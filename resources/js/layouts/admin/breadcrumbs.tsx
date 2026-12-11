import { HomeOutlined } from '@ant-design/icons';
import { Breadcrumb, type BreadcrumbProps } from 'antd';

const defaultBreadcrumb: BreadcrumbProps['items'] = [
    {
        title: <HomeOutlined />,
    },
];

const BreadcrumbRender = () => {
    return <Breadcrumb items={defaultBreadcrumb} />;
};

export default BreadcrumbRender;
