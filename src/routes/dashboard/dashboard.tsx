import {
  BulbOutlined,
  CloudOutlined,
  PoweroffOutlined,
  RightOutlined,
} from '@ant-design/icons'
import { createFileRoute, Link } from '@tanstack/react-router'
import { Card, Col, Flex, List, message, Row } from 'antd'
import React from 'react'
import { useTranslation } from 'react-i18next'
import StatsCard from './components/StatsCard'
import { useGetUsers, useUsersOverviewQueries } from '@/queries'
import { getFormattedDate } from '@/helpers'
import BreadcrumbsCard from '@/components/BreadcrumbsCard'
import Avatar from '@/components/Avatar'

const Dashboard: React.FunctionComponent = () => {
  const { data, error, isLoading } = useGetUsers({
    page: 1,
    pageSize: 5,
    status: 'active',
    sortBy: 'updatedAt',
  })
  const [
    { data: totalData, error: totalError },
    { data: inactiveData, error: inactiveError },
  ] = useUsersOverviewQueries()

  const { t } = useTranslation()

  React.useEffect(() => {
    const err = error || totalError || inactiveError
    if (err) {
      message.error(
        err.message ||
          (error ? t('error.defaultMessage') : t('error.someDataMissing')),
        6,
      )
    }
  }, [error, totalError, inactiveError])

  const dataCards = React.useMemo(() => {
    return [
      {
        title: t('dashboard.total.title'),
        desc: t('dashboard.total.desc'),
        value: totalData?.pagination.total,
        icon: CloudOutlined,
      },
      {
        title: t('dashboard.active.title'),
        desc: t('dashboard.active.desc'),
        value: data?.pagination.total,
        icon: BulbOutlined,
      },
      {
        title: t('dashboard.inactive.title'),
        desc: t('dashboard.inactive.desc'),
        value: inactiveData?.pagination.total,
        icon: PoweroffOutlined,
      },
    ]
  }, [t, data, totalData, inactiveData])

  return (
    <Flex vertical gap={16}>
      <BreadcrumbsCard title={t('dashboard.welcomeTitle')}></BreadcrumbsCard>
      <Row gutter={[16, 16]}>
        {dataCards.map((item, index) => {
          return (
            <Col xs={24} sm={12} lg={8} key={`stat_card_${index}`}>
              <StatsCard {...item} />
            </Col>
          )
        })}
      </Row>
      <Card
        title={t('dashboard.usersList.title')}
        styles={{ body: { padding: 0 } }}
        extra={
          <div className="tw:mt-1.5">
            <Link to="/users/list">
              <Flex gap={8}>
                <div className="tw:typo-footnote-regular">
                  {t('dashboard.usersList.link')}
                </div>
                <RightOutlined />
              </Flex>
            </Link>
          </div>
        }
      >
        <List
          loading={isLoading}
          size="large"
          itemLayout="horizontal"
          dataSource={data?.items}
          renderItem={(item) => (
            <List.Item>
              <List.Item.Meta
                avatar={
                  <Avatar firstName={item.firstName} lastName={item.lastName} />
                }
                title={
                  <p className="tw:typo-h5-medium tw:text-ant-neutral-11">{`${item.firstName} ${item.lastName}`}</p>
                }
                description={
                  <p className="tw:typo-body-regular tw:text-ant-neutral-7">
                    {item.email}
                  </p>
                }
              />
              <p className="tw:typo-body-regular tw:text-ant-neutral-7">
                {getFormattedDate(item.updatedAt)}
              </p>
            </List.Item>
          )}
        />
      </Card>
    </Flex>
  )
}

export const Route = createFileRoute('/')({
  component: Dashboard,
  staticData: {
    title: 'dashboard.title',
  },
})
