export default function AvatarCard() {
  return (
    <div className="bg-surface-container-low rounded-xl p-8 relative overflow-hidden pillow-shadow group">
      <div className="absolute -top-12 -right-12 w-64 h-64 bg-primary-container/20 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-secondary-container/20 rounded-full blur-2xl"></div>

      <div className="relative z-10 flex flex-col items-center">
        <div className="w-full aspect-square max-w-sm flex items-center justify-center relative">
          <div className="absolute rounded-xl inset-0 bg-white/40 organic-blob animate-pulse"></div>
          <img
            alt="Customizable Avatar"
            className="w-full rounded-xl h-full object-contain relative z-10 drop-shadow-2xl"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVboWmUAGBRK8BRCv_I-zHI4zSOhmUJEYyaBDEUtM30JS7XiBHQ7bX_w3e-gkkyGSKkwDsC8tz_cqAfUcqSBU-FXEkXqheF__4xBioCi-1RhwYRkCIat5vmr2nM11EvLgSFKauDUAKMmtR2IxhlS7vpAm_1EwfuFfOxQJF7EbzBJPtKnYXYqheAcAyEXZowt3mPTT4bVEJPKGOG_-uyCLGotIcm-kQrMdUMBTT9DaOzT8Hu-Y2bIGcmppx89OednzgsWo9FkzoHxCH"
          />
        </div>

        <h2 className="font-headline text-3xl font-extrabold mt-6 text-on-surface">
          Cəsur Kəşfiyyatçı
        </h2>
        <p className="text-on-surface-variant font-medium">
          Böyük macəralar səni gözləyir!
        </p>
      </div>
    </div>
  );
}