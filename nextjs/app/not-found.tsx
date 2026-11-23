import { MoveLeft } from "lucide-react";
import Link from "next/link";
import styles from "./notFound.module.css"
export default function NotFound() {
  return (
    <div className={styles.notFound}>
      <h1>404</h1>
      <h2>Axtardığınız səhifə tapılmadı!</h2>
      <div className={styles.back}>
        <Link href="/">
          <MoveLeft />
          Ana Səhifə
        </Link>
      </div>
    </div>
  );
}
