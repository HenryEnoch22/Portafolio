import { useLanguage } from "../../i18n/store";

export default function DownloadCVButton() {
  const { t } = useLanguage();

  return (
    <a
      href="/cv/Henry_Enoch_Francisco_Vazquez_CV.pdf"
      download
      className="action action-secondary"
    >
      <i className="fa-solid fa-download"></i>
      {t.hero.downloadCv}
    </a>
  );
}
