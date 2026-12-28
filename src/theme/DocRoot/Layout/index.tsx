import type {Props} from '@theme/DocRoot/Layout';
import BackToTopButton from '@theme/BackToTopButton';

export default function DocRootLayout({children}: Props) {
  return (
    <main className="group-pages">
      <BackToTopButton/>
      {children}
    </main>
  );
}
