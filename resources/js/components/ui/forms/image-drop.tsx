import { ImageUp, Trash2 } from 'lucide-react';
import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type Props = {
    name: string;
    currentUrl?: string | null;
    onChange?: (file: File | null) => void;
};

const ACCEPTED = 'image/jpeg,image/png,image/webp';
const MAX_BYTES = 4 * 1024 * 1024;

/**
 * Picture picker that accepts a drop, a click or the keyboard, and always
 * shows what is currently selected.
 */
export default function ImageDrop({ name, currentUrl, onChange }: Props) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState<string | null>(currentUrl ?? null);
    const [fileName, setFileName] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [localError, setLocalError] = useState<string | null>(null);

    const accept = (file: File | null) => {
        if (file === null) {
            setPreview(currentUrl ?? null);
            setFileName(null);
            setLocalError(null);
            onChange?.(null);

            return;
        }

        if (!ACCEPTED.split(',').includes(file.type)) {
            setLocalError('Formats acceptés : JPG, PNG ou WebP.');

            return;
        }

        if (file.size > MAX_BYTES) {
            setLocalError('La photo ne doit pas dépasser 4 Mo.');

            return;
        }

        setLocalError(null);
        setFileName(file.name);
        setPreview(URL.createObjectURL(file));
        onChange?.(file);
    };

    const applyToInput = (file: File) => {
        const transfer = new DataTransfer();
        transfer.items.add(file);

        if (inputRef.current) {
            inputRef.current.files = transfer.files;
        }
    };

    return (
        <div className="grid gap-2">
            <div
                role="button"
                tabIndex={0}
                aria-label="Ajouter une photo"
                onClick={() => inputRef.current?.click()}
                onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        inputRef.current?.click();
                    }
                }}
                onDragOver={(event) => {
                    event.preventDefault();
                    setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(event) => {
                    event.preventDefault();
                    setIsDragging(false);

                    const file = event.dataTransfer.files[0] ?? null;

                    if (file) {
                        applyToInput(file);
                        accept(file);
                    }
                }}
                className={cn(
                    'flex cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-input p-6 text-center transition-colors outline-none hover:border-primary/50 focus-visible:ring-[3px] focus-visible:ring-ring/50',
                    isDragging && 'border-primary bg-accent',
                )}
            >
                {preview ? (
                    <img
                        src={preview}
                        alt=""
                        className="h-36 w-full max-w-sm rounded-md object-cover"
                    />
                ) : (
                    <span className="flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
                        <ImageUp className="size-6" />
                    </span>
                )}

                <div>
                    <p className="text-sm font-medium">
                        {isDragging
                            ? 'Relâchez pour déposer la photo'
                            : 'Glissez une photo ici, ou cliquez pour en choisir une'}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                        JPG, PNG ou WebP, 4 Mo maximum
                    </p>
                </div>
            </div>

            <input
                ref={inputRef}
                id={name}
                type="file"
                name={name}
                accept={ACCEPTED}
                className="sr-only"
                onChange={(event) => accept(event.target.files?.[0] ?? null)}
            />

            {fileName && (
                <div className="flex items-center justify-between gap-3 rounded-md bg-muted px-3 py-2">
                    <span className="truncate text-sm">{fileName}</span>
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                            if (inputRef.current) {
                                inputRef.current.value = '';
                            }
                            accept(null);
                        }}
                    >
                        <Trash2 />
                        Retirer
                    </Button>
                </div>
            )}

            {localError && (
                <p className="text-sm text-destructive">{localError}</p>
            )}
        </div>
    );
}
