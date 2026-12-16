// SPDX-License-Identifier: AGPL-3.0-only
import { getAuthenticatedUser, getLinkProps, useIntl, useSiteConfig } from '@openedx/frontend-base';
import { Hyperlink } from '@openedx/paragon';

import { resolveHttpUrl } from '../httpUrl';
import { useCertificates } from './portalData';
import { dashboardUrl, PortalShell } from './portalShell';

const STATUS_VI: Record<string, string> = {
  downloadable: 'Sẵn sàng tải về',
  generating: 'Đang tạo',
  generating_pdf: 'Đang tạo bản PDF',
  unavailable: 'Chưa khả dụng',
};

export function NextgenAchievementsPage() {
  const user = getAuthenticatedUser();
  const intl = useIntl();
  const { lmsBaseUrl } = useSiteConfig();
  const { data, hasError, refetch } = useCertificates();
  const certificates = data?.filter(cert => cert.is_passing);
  const name = user ? (user.name || user.username) : '';
  return (
    <PortalShell active="achievements" title="Thành tích">
      <section className="ngr-ach__hero">
        <div className="ngr-ach__intro">
          <p className="ngr-ach__eyebrow">Thành tích</p>
          <h1 className="ngr-ach__title">{name ? `Chứng chỉ của ${name}` : 'Chứng chỉ của em'}</h1>
          <p>Chứng chỉ ghi nhận các khóa học em đã hoàn thành. Khi thầy cô mở chứng chỉ cho khóa học, em sẽ thấy và tải về nó ở đây.</p>
          <div className="ngr-ach__count"><b>{certificates ? certificates.length : '…'}</b> chứng chỉ đã đạt</div>
        </div>
      </section>
      {hasError && (
        <div className="ngr-p-error" role="alert">
          Chưa tải được chứng chỉ. <button type="button" onClick={() => refetch()}>Thử lại</button>
        </div>
      )}
      {certificates && certificates.length === 0 && (
        <section className="ngr-p-card ngr-p-note">
          <b>Chưa có chứng chỉ nào</b>
          <p className="ngr-p-muted">Tiếp tục học để hoàn thành khóa và nhận chứng chỉ nhé. <Hyperlink {...getLinkProps(dashboardUrl())}>Về bảng học tập</Hyperlink></p>
        </section>
      )}
      {certificates && certificates.length > 0 && (
        <ul className="ngr-ach__list">
          {certificates.map((cert) => {
            const downloadUrl = resolveHttpUrl(cert.download_url, lmsBaseUrl);
            return (
              <li key={`${cert.course_id}-${cert.uuid ?? ''}`} className="ngr-ach__item is-earned">
                <span className="ngr-ach__medal" aria-hidden="true">{cert.certificate_type.charAt(0).toUpperCase()}</span>
                <b>{cert.course_display_name || cert.course_id}</b>
                <span className="ngr-ach__how">{intl.formatDate(cert.created_date)}</span>
                <span className="ngr-ach__state">{STATUS_VI[cert.status] || cert.status}</span>
                {downloadUrl && (
                  <Hyperlink {...getLinkProps(downloadUrl)} className="ngr-ach__x">Tải chứng chỉ</Hyperlink>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </PortalShell>
  );
}
