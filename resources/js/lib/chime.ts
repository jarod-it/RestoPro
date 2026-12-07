type ChimeTone = 'site' | 'worker' | 'company';

/** Fondamentale des deux frappes, par espace. */
const ROOT: Record<ChimeTone, number> = {
    site: 68,
    worker: 76,
    company: 58,
};

/**
 * Un riser discret, puis deux frappes graves. Rien n est charge: tout est
 * synthetise, donc aucune requete et aucun fichier a servir.
 *
 * Les navigateurs refusent de demarrer l audio sans geste prealable sur la
 * page. Dans ce cas l appel ne fait rien: un ecran d accueil ne vaut jamais
 * une erreur dans la console.
 */
export function playWelcomeChime(tone: ChimeTone): void {
    if (typeof window === 'undefined') {
        return;
    }

    const AudioContextClass =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;

    if (!AudioContextClass) {
        return;
    }

    try {
        const context = new AudioContextClass();

        void context.resume().catch(() => undefined);

        const master = context.createGain();
        master.gain.value = 0.32;
        master.connect(context.destination);

        const now = context.currentTime;
        const root = ROOT[tone];

        // Riser: un souffle filtre dont la coupure monte jusqu a la premiere
        // frappe, pour installer l attente.
        const noise = context.createBufferSource();
        const frames = Math.floor(context.sampleRate * 0.75);
        const buffer = context.createBuffer(1, frames, context.sampleRate);
        const channel = buffer.getChannelData(0);

        for (let index = 0; index < frames; index += 1) {
            channel[index] = (Math.random() * 2 - 1) * (index / frames);
        }

        noise.buffer = buffer;

        const sweep = context.createBiquadFilter();
        sweep.type = 'bandpass';
        sweep.Q.value = 1.4;
        sweep.frequency.setValueAtTime(140, now);
        sweep.frequency.exponentialRampToValueAtTime(1400, now + 0.62);

        const riserGain = context.createGain();
        riserGain.gain.setValueAtTime(0.0001, now);
        riserGain.gain.exponentialRampToValueAtTime(0.25, now + 0.55);
        riserGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);

        noise.connect(sweep).connect(riserGain).connect(master);
        noise.start(now);
        noise.stop(now + 0.75);

        // Les deux frappes: une fondamentale qui retombe, doublee une octave
        // plus bas pour le corps.
        const strike = (at: number, frequency: number, level: number) => {
            [frequency, frequency / 2].forEach((pitch, index) => {
                const oscillator = context.createOscillator();
                const gain = context.createGain();

                oscillator.type = 'sine';
                oscillator.frequency.setValueAtTime(pitch * 1.25, at);
                oscillator.frequency.exponentialRampToValueAtTime(
                    pitch,
                    at + 0.09,
                );

                const peak = index === 0 ? level : level * 0.55;
                gain.gain.setValueAtTime(0.0001, at);
                gain.gain.exponentialRampToValueAtTime(peak, at + 0.015);
                gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.45);

                oscillator.connect(gain).connect(master);
                oscillator.start(at);
                oscillator.stop(at + 0.5);
            });
        };

        strike(now + 0.6, root, 0.9);
        strike(now + 0.88, root * 0.84, 0.75);

        window.setTimeout(
            () => void context.close().catch(() => undefined),
            2000,
        );
    } catch {
        // Audio indisponible ou bloque: l ecran se joue en silence.
    }
}
