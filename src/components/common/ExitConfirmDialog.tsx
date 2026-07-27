import { LogOut } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface ExitConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}

export const ExitConfirmDialog = ({ open, onOpenChange, onConfirm }: ExitConfirmDialogProps) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent className="sm:max-w-md rounded-[28px] p-6 bg-white border-zinc-100 shadow-xl" showCloseButton={false}>
      <DialogHeader>
        <div className="w-11 h-11 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center mb-1"><LogOut size={20} /></div>
        <DialogTitle className="text-xl font-bold text-zinc-900">Leave this portal?</DialogTitle>
      </DialogHeader>
      <p className="text-sm text-zinc-500">You will return to the role selection screen.</p>
      <div className="flex gap-3 pt-2">
        <Button variant="outline" onClick={() => onOpenChange(false)} className="flex-1 h-12 rounded-xl border-zinc-200 text-zinc-700 font-bold hover:bg-zinc-100">Cancel</Button>
        <Button onClick={onConfirm} className="flex-1 h-12 rounded-xl bg-primary text-white font-bold hover:bg-teal-700">Leave</Button>
      </div>
    </DialogContent>
  </Dialog>
);
