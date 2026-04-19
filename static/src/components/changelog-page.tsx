import React from 'react'
import { useTranslation } from 'react-i18next'
import { FaCodeBranch, FaTag } from 'react-icons/fa'
import { changelog, APP_VERSION } from '../changelog'

const ChangelogPage: React.FC = () => {
  const { t } = useTranslation()

  const formatDate = (dateStr: string) => {
    const [y, m, d] = dateStr.split('-')
    return `${d}.${m}.${y}`
  }

  return (
    <>
      <div className="fm-page-header">
        <div>
          <h1 className="page-title">
            <FaCodeBranch className="page-icon" />
            {t('changelog.title')}
          </h1>
          <p className="page-subtitle">{t('changelog.subtitle')}</p>
        </div>
      </div>

      <div className="fm-changelog-list">
        {changelog.map((entry) => {
          const isCurrent = entry.version === APP_VERSION
          return (
            <div
              key={entry.version}
              className={`fm-card ${isCurrent ? 'fm-card-accent fm-changelog-current' : ''} mb-3`}
            >
              <div className="fm-card-body">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <FaTag className={isCurrent ? 'text-warning' : 'text-muted'} style={{ fontSize: '0.85rem' }} />
                  <strong style={{ fontSize: '1rem' }}>v{entry.version}</strong>
                  <span className="text-muted" style={{ fontSize: '0.8rem' }}>
                    {formatDate(entry.date)}
                  </span>
                  {isCurrent && (
                    <span className="fm-changelog-badge">
                      {t('changelog.current')}
                    </span>
                  )}
                </div>
                <ul className="mb-0 ps-4">
                  {entry.changeKeys.map((key) => (
                    <li key={key} style={{ fontSize: '0.85rem' }}>
                      {t(`changelog.changes.${key}`)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}

export default ChangelogPage
