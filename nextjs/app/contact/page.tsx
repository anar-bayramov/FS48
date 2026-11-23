import { Phone, Mail, MapPin } from "lucide-react";
import styles from "./contact.module.css"
export default function Page() {
  return (
    <div className={styles.contactContainer}>
      <h1 className={styles.title}>Bizimlə əlaqə</h1>
      <div className={styles.info}>
        <p>
          <Phone /> +994123456789
        </p>
        <p>
          <Mail /> example@gmail.com
        </p>
        <p>
          <MapPin /> Bakı, Azərbaycan
        </p>
      </div>
    </div>
  );
}
