import { Head } from '@inertiajs/react';
import ContractApplyScreen from '@/components/screens/contracts/contract-apply-screen';

type Props = {
    contract: React.ComponentProps<typeof ContractApplyScreen>['contract'];
};

export default function ContractApply({ contract }: Props) {
    return (
        <>
            <Head title={`Postuler: ${contract.title}`} />
            <ContractApplyScreen contract={contract} />
        </>
    );
}
