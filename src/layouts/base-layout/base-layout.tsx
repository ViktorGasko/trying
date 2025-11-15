import { HomeOutlined, UserOutlined } from '@ant-design/icons'
import { Link, useRouterState } from '@tanstack/react-router'
import { Layout, Menu } from 'antd'
import React from 'react'
import classes from './base-layout.module.scss'
import type { MenuProps } from 'antd'
import { useTranslation } from 'react-i18next'

type MenuItem = Required<MenuProps>['items'][number]

const BaseLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const router = useRouterState()
  const { t } = useTranslation()
  const last = router.matches[router.matches.length - 1].fullPath

  const items: Array<MenuItem> = React.useMemo(
    () => [
      {
        key: '/',
        label: <Link to="/">{t('dashboard.title')}</Link>,
        icon: <HomeOutlined />,
      },
      {
        key: '/users/list',
        label: <Link to="/users/list">{t('usersList.title')}</Link>,
        icon: <UserOutlined />,
      },
    ],
    [],
  )

  return (
    <Layout className={classes['app-layout']}>
      <Layout.Header className={`${classes['header-bg']} tw:p-0!`}>
        <div
          className={`${classes['app-header']} ${classes['header-bg']} tw:max-w-6xl tw:mx-auto app-header`}
        >
          <Link to="/" className={`${classes['app-logo-wrapper']} tw:mr-4`}>
            <div className={classes['demo-logo']} />
            <div className="tw:text-white tw:text-2xl tw:hidden tw:font-bold tw:sm:block">
              UserManager
            </div>
          </Link>
          <Menu
            theme="dark"
            mode="horizontal"
            items={items}
            className={classes['app-menu']}
            selectedKeys={[last]}
          />
          <div className="tw:text-white tw:ml-4">
            <UserOutlined className="tw:mr-2" />
            John Doe
          </div>
        </div>
      </Layout.Header>
      <Layout.Content>
        <div className="tw:w-full tw:max-w-6xl tw:mx-auto tw:p-4">
          {children}
        </div>
      </Layout.Content>
    </Layout>
  )
}

export default BaseLayout
