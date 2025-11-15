import { useMatches } from '@tanstack/react-router'
import { Breadcrumb, Card } from 'antd'
import React from 'react'
import { useTranslation } from 'react-i18next'

const BreadcrumbsCard: React.FC<{ title?: string }> = ({ title }) => {
  const { t } = useTranslation()
  const matches = useMatches()

  const items = React.useMemo(() => {
    return matches
      .filter((m) => m.staticData?.title)
      .map((m) => ({
        title: t(m.staticData.title!),
        href: m.pathname,
        className:
          'tw:typo-body-regular! tw:text-ant-neutral-7! tw:focus:text-ant-neutral-9! tw:hover:text-ant-neutral-9!',
      }))
  }, [matches, t])

  return (
    <Card>
      <Breadcrumb items={items} className="tw:mb-2!" />
      {title ? (
        <h1 className="tw:typo-h2-medium tw:text-ant-neutral-11">{title}</h1>
      ) : null}
    </Card>
  )
}

export default BreadcrumbsCard
