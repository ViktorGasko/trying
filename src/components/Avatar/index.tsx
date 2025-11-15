import { Flex } from 'antd'

const Avatar: React.FC<{ firstName: string; lastName: string }> = ({
  firstName,
  lastName,
}) => {
  return (
    <Flex
      justify="center"
      align="center"
      className="tw:rounded-2xl tw:w-8 tw:h-8 tw:bg-ant-volcano-4 tw:text-white"
    >
      {(firstName[0] + lastName[0]).toLocaleUpperCase()}
    </Flex>
  )
}

export default Avatar
