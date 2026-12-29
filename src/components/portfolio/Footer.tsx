export default function Footer() {
  return (
    <footer className="bg-charcoal text-mist">
      <div className="page-width">
        <div className="flex flex-col gap-x-8 gap-y-1 border-t border-rule-dark py-8 text-[0.9375rem] sm:flex-row sm:justify-between">
          <p>© {__BUILD_MONTH__.slice(0, 4)} Favour Ogabi</p>
          <p>Architect at Advanced Engineering Consultants, Lagos</p>
        </div>
      </div>
    </footer>
  )
}
