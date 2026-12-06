export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#top" className={`logo ${light ? 'logo--light' : ''}`} aria-label="Feinkorn – zur Startseite">
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
        <path
          d="M16 4c-3.6 4-3.6 9 0 13 3.6-4 3.6-9 0-13Zm0 13c-4.6-.4-7.8 2-8.4 6.2 4.6.4 7.8-2 8.4-6.2Zm0 0c4.6-.4 7.8 2 8.4 6.2-4.6.4-7.8-2-8.4-6.2Zm0 6.2V29"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
      <span>Feinkorn</span>
    </a>
  )
}
