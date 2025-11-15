import BreadcrumbsCard from '@/components/BreadcrumbsCard'
import { createFileRoute } from '@tanstack/react-router'
import React from 'react'
import { useTranslation } from 'react-i18next'

const UsersList: React.FunctionComponent = () => {
  const { t } = useTranslation()
  return (
    <>
      <BreadcrumbsCard title={t('dashboard.welcomeTitle')}></BreadcrumbsCard>
      <h1 className="tw:text-2xl tw:font-bold mb-4">Users List</h1>
    </>
  )
}

export const Route = createFileRoute('/users/list')({
  component: UsersList,
  staticData: {
    title: 'usersList.title',
  },
})
