import { Card } from 'antd'

type StatsCardProps = {
  title: string
  desc: string
  value?: string | number
  icon: React.ComponentType
}

const StatsCard: React.FC<StatsCardProps> = ({
  title,
  desc,
  value,
  icon: Icon,
}) => {
  return (
    <Card
      size="small"
      title={<h2 className="tw:typo-body-medium">{title}</h2>}
      extra={<Icon />}
    >
      <p>
        <span className="tw:typo-h3-regular tw:mb-1 tw:text-ant-neutral-11">
          {value || '-'}
        </span>
        <br />
        <span className="tw:typo-caption-2 tw:text-ant-neutral-7">{desc}</span>
      </p>
    </Card>
  )
}

export default StatsCard
