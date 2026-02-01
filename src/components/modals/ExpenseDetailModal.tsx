import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Expense, formatCurrency, formatDate } from '@/data/dummyData';
import CategoryBadge from '@/components/ui/CategoryBadge';
import { Calendar, User, FileText, Image, Video, ExternalLink, Receipt } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface ExpenseDetailModalProps {
  expense: Expense | null;
  open: boolean;
  onClose: () => void;
}

const ExpenseDetailModal = ({ expense, open, onClose }: ExpenseDetailModalProps) => {
  const [imageExpanded, setImageExpanded] = useState<string | null>(null);

  if (!expense) return null;

  const getYouTubeEmbedUrl = (url: string) => {
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/);
    return match ? `https://www.youtube.com/embed/${match[1]}` : null;
  };

  const embedUrl = expense.videoUrl ? getYouTubeEmbedUrl(expense.videoUrl) : null;

  return (
    <>
      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent className="max-w-md mx-4 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl">Detail Pengeluaran</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <CategoryBadge category={expense.category} />
              <span className="text-2xl font-bold text-expense">
                -{formatCurrency(expense.amount)}
              </span>
            </div>

            <div className="space-y-3 rounded-lg bg-muted/50 p-4">
              <div className="flex items-start gap-3">
                <Receipt className="h-4 w-4 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-xs text-muted-foreground">Item</p>
                  <p className="font-medium">{expense.item}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Tanggal</p>
                  <p className="font-medium">{formatDate(expense.date)}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <User className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Penanggung Jawab</p>
                  <p className="font-medium">{expense.personInCharge}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FileText className="h-4 w-4 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-xs text-muted-foreground">Keterangan</p>
                  <p className="font-medium">{expense.description}</p>
                </div>
              </div>
            </div>

            {/* Nota/Receipt */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Receipt className="h-4 w-4 text-muted-foreground" />
                <p className="text-sm font-medium">Nota Pembelian</p>
              </div>
              <div
                className="relative cursor-pointer overflow-hidden rounded-lg border"
                onClick={() => setImageExpanded(expense.receiptUrl)}
              >
                <img
                  src={expense.receiptUrl}
                  alt="Nota pembelian"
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

            {/* Photo Gallery */}
            {expense.photos && expense.photos.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Image className="h-4 w-4 text-muted-foreground" />
                  <p className="text-sm font-medium">Galeri Foto</p>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {expense.photos.map((photo, index) => (
                    <div
                      key={index}
                      className="relative cursor-pointer overflow-hidden rounded-lg border"
                      onClick={() => setImageExpanded(photo)}
                    >
                      <img
                        src={photo}
                        alt={`Foto dokumentasi ${index + 1}`}
                        className="h-24 w-full object-cover transition-transform hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Video */}
            {expense.videoUrl && (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Video className="h-4 w-4 text-muted-foreground" />
                  <p className="text-sm font-medium">Video Dokumentasi</p>
                </div>
                {embedUrl ? (
                  <div className="aspect-video overflow-hidden rounded-lg border">
                    <iframe
                      src={embedUrl}
                      title="Video dokumentasi"
                      className="h-full w-full"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => window.open(expense.videoUrl, '_blank')}
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Buka Video
                  </Button>
                )}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={!!imageExpanded} onOpenChange={() => setImageExpanded(null)}>
        <DialogContent className="max-w-3xl p-2">
          {imageExpanded && (
            <img
              src={imageExpanded}
              alt="Foto"
              className="w-full rounded-lg"
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ExpenseDetailModal;
