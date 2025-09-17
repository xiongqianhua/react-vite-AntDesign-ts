import { lazy } from 'react';
import {
  FundOutlined,
  RiseOutlined,
  ToolOutlined,
  BoxPlotOutlined,
  ApartmentOutlined,
  ProjectOutlined,
  SettingOutlined,
  LineChartOutlined,
} from '@ant-design/icons';

export type CustomMenuItem =  {
  key: string;
  label: string;
  icon?: React.ReactNode;
  href?: string;
  component?: any;
  children?: CustomMenuItem[];
};

export const items: CustomMenuItem[] = [
  {
    key: '1',
    label: '首页',
    href: '/index',
    icon: <ProjectOutlined />,
    component: lazy(() => import('../views/index/page')),
  },
  {
    key: '2',
    label: '数据管理',
    href: '/dataManager',
    icon: <SettingOutlined />,
    children: [
      {
        key: '2-1',
        label: '数据列表',
        icon: <RiseOutlined />,
        href: '/dataManager/episodes',
        component: lazy(() => import('../views/dataManager/episodes/page')),
      },
      {
        key: '2-2',
        label: '任务管理',
        icon: <BoxPlotOutlined />,
        href: '/dataManager/tasks',
        component: lazy(() => import('../views/dataManager/tasks/page')),
      },
      {
        key: '2-3',
        label: '站点排班',
        icon: <ToolOutlined />,
        href: '/dataManager/station',
        component: lazy(() => import('../views/dataManager/station/page')),
      },
    ],
  },
  {
    key: '3',
    label: '站点作业',
    href: '/siteJob',
    icon: <LineChartOutlined />,
    children: [
      {
        key: '3-1',
        label: '数据采集',
        icon: <FundOutlined />,
        href: '/siteJob/dataCollect',
        component: lazy(() => import('../views/siteJob/dataCollect/page')),
      },
      {
        key: '3-2',
        label: '数据质检',
        icon: <ApartmentOutlined />,
        href: '/siteJob/quality',
        component: lazy(() => import('../views/siteJob/quality/page')),
      },
    ],
  },
];
