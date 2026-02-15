import React, { useEffect, useState } from 'react';
import { Table, Button, Drawer, Form, Input, InputNumber, Select, DatePicker, message, Space, Popconfirm, Typography } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons'; // Edit might be needed too
import api from '../services/api';
import dayjs from 'dayjs';

const { Title } = Typography;
const { Option } = Select;

const Donations = () => {
    const [donations, setDonations] = useState([]);
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [drawerVisible, setDrawerVisible] = useState(false);
    const [form] = Form.useForm();

    useEffect(() => {
        fetchDonations();
        fetchMembers();
    }, []);

    const fetchDonations = async () => {
        setLoading(true);
        try {
            const response = await api.get('/donations');
            setDonations(response.data.data.donations);
        } catch (error) {
            message.error('Failed to fetch donations');
        } finally {
            setLoading(false);
        }
    };

    const fetchMembers = async () => {
        try {
            const response = await api.get('/members');
            setMembers(response.data.data.members);
        } catch (error) {
            console.error("Could not fetch members for dropdown");
        }
    };

    const showDrawer = () => {
        form.resetFields();
        form.setFieldsValue({ date: dayjs(), type: 'General' });
        setDrawerVisible(true);
    };

    const onClose = () => {
        setDrawerVisible(false);
        form.resetFields();
    };

    const onFinish = async (values) => {
        try {
            const payload = {
                ...values,
                date: values.date.format('YYYY-MM-DD')
            };
            await api.post('/donations', payload);
            message.success('Donation recorded successfully');
            fetchDonations();
            onClose();
        } catch (error) {
            message.error(error.response?.data?.message || 'Operation failed');
        }
    };

    const handleDelete = async (id) => {
        try {
            await api.delete(`/donations/${id}`);
            message.success('Donation deleted successfully');
            fetchDonations();
        } catch (error) {
            message.error('Failed to delete donation');
        }
    };

    const columns = [
        {
            title: 'Date',
            dataIndex: 'date',
            key: 'date',
            render: (text) => dayjs(text).format('DD-MM-YYYY'),
            sorter: (a, b) => new Date(a.date) - new Date(b.date),
            defaultSortOrder: 'descend',
        },
        {
            title: 'Member',
            dataIndex: 'member',
            key: 'member',
            render: (member) => member ? member.name : 'Anonymous',
        },
        {
            title: 'Amount',
            dataIndex: 'amount',
            key: 'amount',
            render: (amount) => `₹${amount}`,
            sorter: (a, b) => a.amount - b.amount,
        },
        {
            title: 'Type',
            dataIndex: 'type',
            key: 'type',
        },
        {
            title: 'Notes',
            dataIndex: 'notes',
            key: 'notes',
            ellipsis: true,
        },
        {
            title: 'Actions',
            key: 'action',
            render: (_, record) => (
                <Space size="middle">
                    <Popconfirm title="Sure to delete?" onConfirm={() => handleDelete(record.id)}>
                        <Button icon={<DeleteOutlined />} size="small" danger />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
                <Title level={2} style={{ margin: 0, fontSize: '24px' }}>Donations</Title>
                <Button type="primary" icon={<PlusOutlined />} onClick={showDrawer}>
                    Add
                </Button>
            </div>

            <Table
                columns={columns}
                dataSource={donations}
                rowKey="id"
                loading={loading}
                pagination={{ pageSize: 10 }}
                scroll={{ x: 800 }}
            />

            <Drawer
                title="Record New Donation"
                width={360}
                onClose={onClose}
                open={drawerVisible}
                bodyStyle={{ paddingBottom: 80 }}
            >
                <Form layout="vertical" form={form} onFinish={onFinish}>
                    <Form.Item
                        name="amount"
                        label="Amount (₹)"
                        rules={[{ required: true, message: 'Please enter amount' }]}
                    >
                        <InputNumber style={{ width: '100%' }} min={0} placeholder="Amount" />
                    </Form.Item>

                    <Form.Item
                        name="memberId"
                        label="Member (Optional)"
                    >
                        <Select
                            showSearch
                            placeholder="Select a member"
                            optionFilterProp="children"
                            allowClear
                        >
                            {members.map(m => (
                                <Option key={m.id} value={m.id}>{m.name} - {m.phone}</Option>
                            ))}
                        </Select>
                    </Form.Item>

                    <Form.Item
                        name="type"
                        label="Type"
                        rules={[{ required: true }]}
                    >
                        <Select placeholder="Select type">
                            <Option value="General">General</Option>
                            <Option value="Juma Collection">Juma Collection</Option>
                            <Option value="Zakat">Zakat</Option>
                            <Option value="Construction">Construction</Option>
                            <Option value="Other">Other</Option>
                        </Select>
                    </Form.Item>

                    <Form.Item
                        name="date"
                        label="Date"
                        rules={[{ required: true }]}
                    >
                        <DatePicker style={{ width: '100%' }} format="DD-MM-YYYY" />
                    </Form.Item>

                    <Form.Item
                        name="notes"
                        label="Notes"
                    >
                        <Input.TextArea rows={3} placeholder="Optional notes" />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" block>
                            Save Donation
                        </Button>
                    </Form.Item>
                </Form>
            </Drawer>
        </div>
    );
};

export default Donations;
