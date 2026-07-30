import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface ExitConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}

export const ExitConfirmDialog = ({ open, onOpenChange, onConfirm }: ExitConfirmDialogProps) => {
  const { t } = useTranslation();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md rounded-[28px] p-6 bg-white border-zinc-100 shadow-xl" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-zinc-900">
            {t('exitConfirm.title')}
          </DialogTitle>
        </DialogHeader>
        <p className="text-sm text-zinc-500">
          {t('exitConfirm.description')}
        </p>
        <div className="flex gap-3 pt-2">
          <Button 
            variant="outline" 
            onClick={() => onOpenChange(false)} 
            className="flex-1 h-12 rounded-xl border-zinc-200 text-zinc-700 font-bold hover:bg-zinc-100"
          >
            {t('common.cancel')}
          </Button>
          <Button 
            onClick={onConfirm} 
            className="flex-1 h-12 rounded-xl bg-primary text-white font-bold hover:bg-teal-700"
          >
            {t('exitConfirm.leave')}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};