import { brandTitle } from "./brandCopy";
import { brandPaths } from "./brandPaths";
import styles from "./brand.module.scss";

export function Brand() {
  return (
    <div className={styles.brand}>
      <svg
        className={styles.logo}
        viewBox="35 140 915 168"
        role="img"
        aria-labelledby="brand-title"
      >
        <title id="brand-title">{brandTitle}</title>
        <path d={brandPaths.navy} className={styles.navy} fillRule="evenodd" />
        <path d={brandPaths.blue} className={styles.blue} fillRule="evenodd" />
        <path
          d={brandPaths.caption}
          className={styles.caption}
          fillRule="evenodd"
        />
      </svg>
    </div>
  );
}
