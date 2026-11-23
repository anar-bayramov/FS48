import styles from "./products.module.css";

export default function Page() {
  return (
    <div className={styles.productContainer}>
      <h1>Məhsullarımız</h1>

      <div className={styles.products}>
        <div className={styles.product}>
          <h2>MacBook Air M3</h2>
          <p>Qiymət: 2500 AZN</p>
        </div>

        <div className={styles.product}>
          <h2>iPhone 16</h2>
          <p>Qiymət: 2200 AZN</p>
        </div>

        <div className={styles.product}>
          <h2>Samsung Galaxy S25</h2>
          <p>Qiymət: 2000 AZN</p>
        </div>
      </div>
    </div>
  );
}
