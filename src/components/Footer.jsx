export default function Footer() {
  return (
    <footer className="py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-10">
        <div>
          <h3 className="font-heading text-xl text-primary">NovaUI</h3>
          <p className="text-gray-400 text-sm mt-3 max-w-xs">
            A modern UI system for building beautiful digital products.
          </p>
        </div>

        <div className="flex gap-16 text-sm text-gray-400">
          <div>
            <p className="mb-3 text-white">Product</p>
            <p>Features</p>
            <p>Pricing</p>
            <p>Docs</p>
          </div>
          <div>
            <p className="mb-3 text-white">Company</p>
            <p>About</p>
            <p>Careers</p>
            <p>Contact</p>
          </div>
        </div>
      </div>

      <p className="text-center text-gray-500 text-sm mt-10">
        © 2025 NovaUI. All rights reserved.
      </p>
    </footer>
  );
}
