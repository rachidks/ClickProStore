export default function Footer() {
  return (
    <footer className="mt-10 border-t">
      <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-gray-600 dark:text-gray-300">
        <div className="flex justify-between">
          <div>© {new Date().getFullYear()} ClickPro Store</div>
          <div>WhatsApp: +212 693 040 511</div>
        </div>
      </div>
    </footer>
  )
}