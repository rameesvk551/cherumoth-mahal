import React, { useState } from 'react';
import { Layout, Menu, Button, theme, Grid, Drawer } from 'antd';
import {
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    UserOutlined,
    DashboardOutlined,
    TeamOutlined,
    DollarOutlined,
    FileTextOutlined,
    LogoutOutlined,
} from '@ant-design/icons';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const { Header, Sider, Content } = Layout;
const { useBreakpoint } = Grid;

const MainLayout = () => {
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const screens = useBreakpoint();
    const navigate = useNavigate();
    const location = useLocation();
    const { logout, user } = useAuth();
    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();

    // Check if it's mobile (md is 768px in Ant Design)
    // If screens is empty (initial render), assume false or true depending on preference, but usually better to wait.
    // However, screens might be empty on first render. treating !screens.md as mobile might cause flicker.
    // A safer bet is checking if md is explicitly true.
    const isMobile = !screens.md;

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const menuItems = [
        {
            key: '/',
            icon: <DashboardOutlined />,
            label: 'Dashboard',
        },
        {
            key: '/members',
            icon: <TeamOutlined />,
            label: 'Members',
        },
        {
            key: '/donations',
            icon: <DollarOutlined />,
            label: 'Donations',
        },
        {
            key: '/expenses',
            icon: <FileTextOutlined />,
            label: 'Expenses',
        },
    ];

    const MenuContent = () => (
        <>
            <div style={{ height: 64, margin: '16px', background: 'rgba(255, 255, 255, 0.2)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                {!isMobile && collapsed ? (
                    <img src="/logo.png" alt="Logo" style={{ maxHeight: '40px', maxWidth: '40px' }} />
                ) : (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <img src="/logo.png" alt="Logo" style={{ maxHeight: '40px' }} />
                        <span style={{ color: 'white', fontWeight: 'bold', fontSize: '16px' }}>Masjid Mahal</span>
                    </div>
                )}
            </div>
            <Menu
                theme="dark"
                mode="inline"
                selectedKeys={[location.pathname]}
                onClick={({ key }) => {
                    navigate(key);
                    if (isMobile) setMobileOpen(false);
                }}
                items={menuItems}
            />
            <div style={{ position: 'absolute', bottom: 0, width: '100%' }}>
                <Menu
                    theme="dark"
                    mode="inline"
                    selectable={false}
                    items={[
                        {
                            key: 'logout',
                            icon: <LogoutOutlined />,
                            label: 'Logout',
                            onClick: handleLogout
                        }
                    ]}
                />
            </div>
        </>
    );

    return (
        <Layout style={{ minHeight: '100vh' }}>
            {!isMobile && (
                <Sider trigger={null} collapsible collapsed={collapsed}>
                    <MenuContent />
                </Sider>
            )}

            {isMobile && (
                <Drawer
                    placement="left"
                    onClose={() => setMobileOpen(false)}
                    open={mobileOpen}
                    styles={{ body: { padding: 0, backgroundColor: '#001529' } }}
                    width={250}
                    closable={false}
                >
                    <MenuContent />
                </Drawer>
            )}

            <Layout>
                <Header style={{ padding: 0, background: colorBgContainer, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Button
                        type="text"
                        icon={isMobile ? <MenuUnfoldOutlined /> : (collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />)}
                        onClick={() => isMobile ? setMobileOpen(true) : setCollapsed(!collapsed)}
                        style={{
                            fontSize: '16px',
                            width: 64,
                            height: 64,
                        }}
                    />
                    <div style={{ marginRight: 24, display: 'flex', alignItems: 'center', gap: 8 }}>
                        <UserOutlined />
                        <span>{user?.username || 'Admin'}</span>
                    </div>
                </Header>
                <Content
                    style={{
                        margin: '24px 16px',
                        padding: 24,
                        minHeight: 280,
                        background: colorBgContainer,
                        borderRadius: borderRadiusLG,
                        overflow: 'auto',
                    }}
                >
                    <Outlet />
                </Content>
            </Layout>
        </Layout>
    );
};

export default MainLayout;
