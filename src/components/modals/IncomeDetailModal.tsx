import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Income, formatCurrency, formatDate } from '@/data/dummyData';
import CategoryBadge from '@/components/ui/CategoryBadge';
import { Calendar, User, CreditCard, FileText, Image, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface IncomeDetailModalProps {
  income: Income | null;
  open: boolean;
  onClose: () => void;
}

const IncomeDetailModal = ({ income, open, onClose }: IncomeDetailModalProps) => {
  const [imageExpanded, setImageExpanded] = useState(false);

  if (!income) return null;

  return (
    <>
      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent className="max-w-md mx-4">
          <DialogHeader>
            <DialogTitle className="text-xl">Detail Donasi</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <CategoryBadge category={income.method} />
              <span className="text-2xl font-bold text-income">
                +{formatCurrency(income.amount)}
              </span>
            </div>

            <div className="space-y-3 rounded-lg bg-muted/50 p-4">
              <div className="flex items-center gap-3">
                <User className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Donatur</p>
                  <p className="font-medium">{income.donorName}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Tanggal</p>
                  <p className="font-medium">{formatDate(income.date)}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <CreditCard className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Metode</p>
                  <p className="font-medium">{income.method}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FileText className="h-4 w-4 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-xs text-muted-foreground">Keterangan</p>
                  <p className="font-medium">{income.description}</p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Image className="h-4 w-4 text-muted-foreground" />
                <p className="text-sm font-medium">Bukti Transfer</p>
              </div>
              <div
                className="relative cursor-pointer overflow-hidden rounded-lg border"
                onClick={() => setImageExpanded(true)}
              >
                <img
                  src={income.proofUrl}
                  alt="Bukti transfer"
                  className="h-40 w-full object-cover transition-transform hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-foreground/20 opacity-0 transition-opacity hover:opacity-100">
                  <Button variant="secondary" size="sm">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Perbesar
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={imageExpanded} onOpenChange={setImageExpanded}>
        <DialogContent className="max-w-3xl p-2">
          <img
            src={income.proofUrl}
            alt="Bukti transfer"
            className="w-full rounded-lg"
          />
        </DialogContent>
      </Dialog>
    </>
  );
};

export default IncomeDetailModal;
