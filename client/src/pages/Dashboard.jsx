import React, { useEffect, useState } from 'react';
import { Card, Col, Row, Statistic, Typography, Table, message } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined, UserOutlined, WalletOutlined } from '@ant-design/icons';
import api from '../services/api';

const { Title } = Typography;

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalDonations: 0,
        totalExpenses: 0,
        balance: 0,
        totalMembers: 0,
    });
    const [loading, setLoading] = useState(true);

    // Mock recent activity for now, or fetch from endpoints if implemented
    // For MVP, we just show stats.

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const response = await api.get('/dashboard/stats');
            setStats(response.data.data);
        } catch (error) {
            console.error(error);
            message.error('Failed to load dashboard stats');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <Title level={2} style={{ marginBottom: 24 }}>Dashboard</Title>

            <Row gutter={[16, 16]}>
                <Col xs={24} sm={12} lg={6}>
                    <Card loading={loading}>
                        <Statistic
                            title="Total Donations"
                            value={stats.totalDonations}
                            precision={2}
                            valueStyle={{ color: '#3f8600' }}
                            prefix={<ArrowUpOutlined />}
                            suffix="₹" // Assuming INR based on name context
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card loading={loading}>
                        <Statistic
                            title="Total Expenses"
                            value={stats.totalExpenses}
                            precision={2}
                            valueStyle={{ color: '#cf1322' }}
                            prefix={<ArrowDownOutlined />}
                            suffix="₹"
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card loading={loading}>
                        <Statistic
                            title="Current Balance"
                            value={stats.balance}
                            precision={2}
                            valueStyle={{ color: stats.balance >= 0 ? '#3f8600' : '#cf1322' }}
                            prefix={<WalletOutlined />}
                            suffix="₹"
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card loading={loading}>
                        <Statistic
                            title="Total Members"
                            value={stats.totalMembers}
                            prefix={<UserOutlined />}
                            valueStyle={{ color: '#1890ff' }}
                        />
                    </Card>
                </Col>
            </Row>

            <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
                <Col span={24}>
                    <Card title="Quick Actions">
                        <Typography.Paragraph>
                            Use the sidebar to manage Members, record Donations, or add Expenses.
                        </Typography.Paragraph>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default Dashboard;
