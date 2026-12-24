// Ilustraciones de orientación, sin representar casos del laboratorio.
const paths = {
  fija: (
    <>
      <path d="M8 40C6 27 9 14 19 13c6-1 8 3 13 3s8-4 14-3c9 2 12 14 10 27l-3 8c-13 6-29 6-42 0Z" />
      <path d="M12 47c12-6 28-6 40 0M16 32c-1-6 1-11 5-12m7 1 4 2 5-2" />
    </>
  ),
  implante: (
    <>
      <path d="M17 25 15 15C14 6 22 3 28 6l4 2 5-2c7-3 14 1 12 10l-2 9Z" />
      <path d="M23 25v6h18v-6m-17 7 4 24 4 3 4-3 4-24M22 39l20-4M23 45l18-4M25 51l14-4M27 56l10-3" />
    </>
  ),
  estetica: (
    <>
      <path d="M7 43V26c0-7 6-10 12-10s10 4 10 10v17c-4 3-18 3-22 0Zm25 0V26c0-7 5-10 11-10 7 0 11 4 11 10v17c-4 3-18 3-22 0Z" />
      <path d="M13 32v-5q0-5 5-5m19 10v-5q0-5 5-5M55 5v10M50 10h10M29 49v10M24 54h10" />
    </>
  ),
  ferula: (
    <>
      <path d="M6 22Q7 9 17 13c7 3 0 24 15 24s9-21 15-24q10-4 11 9c2 22-12 32-26 32S4 44 6 22Z" />
      <path d="M6 21c7 0 5 24 26 24s19-24 26-24M24 45l-1 7m18-7 1 7M32 46v7" />
    </>
  ),
};
export default function DentalIcon({ tipo }: { tipo: keyof typeof paths }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width="54"
      height="54"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {paths[tipo]}
    </svg>
  );
}
