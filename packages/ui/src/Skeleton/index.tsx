import styles from "./index.module.css";

/**
 * 読み込み中のコンテンツの代わりに、同じ位置に表示するブロック。
 * 親の要素いっぱいに広がるので、大きさは親の要素で決める。親の高さが決まっていなければ 1 文字分の高さになる。
 * 読み上げの対象にはしないので、読み込み中であることは別の方法で伝える
 */
export const Skeleton = () => <span className={styles.skeleton} aria-hidden="true" />;
