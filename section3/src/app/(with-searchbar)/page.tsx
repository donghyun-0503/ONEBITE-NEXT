import styles from "../page.module.css";
import ClientComponents from "./client-components";
import ServerComponents from "@/app/(with-searchbar)/server-components";

export default function Home() {
  return (
    <div className={styles.page}>
      인덱스 페이지
      <ClientComponents>
        <ServerComponents />
      </ClientComponents>
    </div>
  );
}
