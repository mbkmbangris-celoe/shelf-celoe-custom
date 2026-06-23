import { useState } from "react";
import { CompassIcon, MapPinIcon, PackageIcon } from "lucide-react";
import { Dialog, DialogPortal } from "~/components/layout/dialog";
import { Button } from "~/components/shared/button";

export function NewAuditInfoDialog() {
  const [open, setOpen] = useState(false);

  const handleClose = () => setOpen(false);

  return (
    <>
      <Button type="button" onClick={() => setOpen(true)}>
        Buat Audit Baru
      </Button>
      <DialogPortal>
        <Dialog
          open={open}
          onClose={handleClose}
          className="w-full sm:w-[500px]"
          title={<h3 className="text-lg font-semibold">Buat Audit Baru</h3>}
        >
          <div className="px-6 pb-6">
            <p className="mb-6 text-sm text-gray-600">
              audit membantu Anda memeriksa kondisi aset Anda dengan
              membandingkan data yang tercatat dengan keadaan fisik sebenarnya.
              Pilih metode untuk memulai audit Anda:
            </p>

            <div className="space-y-4">
              {/* From Assets */}
              <div className="rounded-lg border border-gray-200 p-4">
                <div className="flex items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary-50">
                    <CompassIcon className="size-5 text-primary-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="mb-1 font-medium text-gray-900">
                      Dari Daftar Aset (mode lanjutan)
                    </h4>
                    <p className="mb-3 text-sm text-gray-600">
                      Pilih aset tertentu untuk diaudit. Cocok untuk pemeriksaan
                      inventaris yang lebih fleksibel atau berbasis proyek.
                      Gunakan menu aksi pada halaman Aset untuk memulai.
                    </p>
                    <Button
                      to="/assets"
                      variant="secondary"
                      size="xs"
                      onClick={handleClose}
                    >
                      Pergi ke Aset
                    </Button>
                  </div>
                </div>
              </div>

              {/* From Location */}
              <div className="rounded-lg border border-gray-200 p-4">
                <div className="flex items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-50">
                    <MapPinIcon className="size-5 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="mb-1 font-medium text-gray-900">
                      Dari Halaman Lokasi
                    </h4>
                    <p className="mb-3 text-sm text-gray-600">
                      Audit semua aset yang ditugaskan ke lokasi tertentu. Ideal
                      untuk pemeriksaan inventaris berdasarkan ruangan atau
                      area. Gunakan menu aksi pada halaman Lokasi untuk memulai.
                    </p>
                    <Button
                      to="/locations"
                      variant="secondary"
                      size="xs"
                      onClick={handleClose}
                    >
                      Pergi ke Lokasi
                    </Button>
                  </div>
                </div>
              </div>

              {/* From Kit */}
              <div className="rounded-lg border border-gray-200 p-4">
                <div className="flex items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-green-50">
                    <PackageIcon className="size-5 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="mb-1 font-medium text-gray-900">
                      Dari Paket Aset
                    </h4>
                    <p className="mb-3 text-sm text-gray-600">
                      Audit semua aset dalam paket tertentu. Sangat cocok untuk
                      memverifikasi bahwa isi paket lengkap. Gunakan menu aksi
                      pada halaman Paket untuk memulai.
                    </p>
                    <Button
                      to="/kits"
                      variant="secondary"
                      size="xs"
                      onClick={handleClose}
                    >
                      Pergi ke Paket
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Dialog>
      </DialogPortal>
    </>
  );
}
