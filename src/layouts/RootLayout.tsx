import React, { useState, useEffect } from "react";
import {
  Layout,
  Menu,
  Breadcrumb,
  Switch,
  Button,
  ConfigProvider,
  theme,
  Watermark,
  App,
} from "antd";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { items } from "../router/menusList";
import { LogoutOutlined } from "@ant-design/icons";
import NET from "../components/netTips/netTips";
const { Header, Content, Footer, Sider } = Layout;
import type { CustomMenuItem} from '../router/menusList';
import type { MenuProps } from 'antd';

const findHref = (items: CustomMenuItem[], key: string): string | undefined => {
  for (const item of items) {
    if (item.key === key) {
      return item.href;
    }
    if (item.children) {
      const found = findHref(item.children, key);
      if (found) return found;
    }
  }
  return undefined;
}

const findKeyPathByHref = (items: CustomMenuItem[], href: string, path: string[] = []): string[] | undefined => {
  for (const item of items) {
    const currentPath = [...path, item.key];
    if (item.href === href) return currentPath;
    if (item.children) {
      const childResult = findKeyPathByHref(item.children, href, currentPath);
      if (childResult) return childResult;
    }
  }
  return undefined;
}
const generateBreadcrumbs = (path: string[] | undefined) => {
  const breadcrumbItems: { title: string; key: string }[] = [];
  if(path && path.length > 0) {
    const firstLevel = items.find(item => item.key == path[0]);
    if (firstLevel) {
      breadcrumbItems.push({
        title: firstLevel.label,
        key: firstLevel.key
      });
      
      if (path[1] && firstLevel.children) {
        const secondLevel = firstLevel.children.find(child => child && child.key === path[1]);
        if (secondLevel) {
          breadcrumbItems.push({
            title: secondLevel.label,
            key: secondLevel.key
          });
        }
      }
    }
  }
  return breadcrumbItems;
};

const RootLayout: React.FC = () => {
  const navigate = useNavigate();
  const url = useLocation()
  const urltokey = findKeyPathByHref(items, url.pathname);
  const [collapsed, setCollapsed] = useState(false);
  const [checked, setChecked] = useState(false);
  const [selectKey, setSelectKey] = useState(urltokey);

  const [user, setUser] = useState<{
    username: string;
    email: string;
    id: number;
    display_name: string;
  }>(
    {} as { username: string; email: string; id: number; display_name: string }
  );
  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("login_user") || "{}");
    setUser(u);
  }, []);

  const {
    token: { colorBgContainer},
  } = theme.useToken();

  const handleMenuClick: MenuProps["onClick"] = (e: any) => {
    const href = findHref(items, e.key);
    if (href) {
      navigate(href);
    }
  };
  const loginout = () => {
    localStorage.removeItem("login_user");
    navigate("/login");
  };
  useEffect(() => {
    const urltokey = findKeyPathByHref(items, url.pathname);
    if (urltokey) {
      setSelectKey(urltokey);
    }
  }, [url.pathname]);
  return (
    <App>
      <Watermark content={[user?.username || ""]}>
        <ConfigProvider
          theme={{
            algorithm: checked ? theme.darkAlgorithm : theme.defaultAlgorithm,
            token: { colorPrimary: "#693BF0" },
          }}
        >
          {" "}
          <NET />
          <Layout style={{ minHeight: "100vh" }}>
            <Sider
              collapsible
              collapsed={collapsed}
              onCollapse={(value) => setCollapsed(value)}
            >
              <div
                className="demo-logo-vertical"
                style={{
                  display: "flex",
                  padding: 12,
                  overflow: "hidden",
                  alignItems: "center",
                }}
              >
                <div className="logo"></div>
                <div className="title">Fourier Arts</div>
              </div>
              <Menu
                theme="dark"
                mode="inline"
                defaultSelectedKeys={selectKey}
                selectedKeys={selectKey}
                items={items}
                style={{ flex: 1, minWidth: 0 }}
                onClick={handleMenuClick}
              />
            </Sider>
            <Layout>
              <Header style={{ padding: 0, background: checked ? '' : colorBgContainer, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} >
                <div style={{ marginLeft: 24 }}>
                  <Breadcrumb items={generateBreadcrumbs(urltokey)} />
                </div>
                <div
                  style={{
                    marginRight: 24,
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <Switch
                    checkedChildren="暗黑"
                    unCheckedChildren="明亮"
                    checked={checked}
                    onChange={setChecked}
                  />
                  <div style={{ margin: "0 12px" }}>
                    你好！{user?.display_name}
                  </div>
                  <Button
                    type="link"
                    icon={<LogoutOutlined />}
                    onClick={loginout}
                  >
                    退出
                  </Button>
                </div>
              </Header>
              <Content style={{ margin: "16px" }}>
                <div
                  style={{
                    padding: 12,
                    minHeight: 360,
                  }}
                >
                  <Outlet />
                </div>
              </Content>
              <Footer style={{ textAlign: "center" }}>
                Fourier Arts ©{new Date().getFullYear()}
              </Footer>
            </Layout>
          </Layout>
        </ConfigProvider>
      </Watermark>
    </App>
  );
};

export default RootLayout;
