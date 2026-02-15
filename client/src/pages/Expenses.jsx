import React, { useEffect, useState } from 'react';
import { Table, Button, Drawer, Form, Input, InputNumber, Select, DatePicker, message, Space, Popconfirm, Typography } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import api from '../services/api';
import dayjs from 'dayjs';

const { Title } = Typography;
const { Option } = Select;

const Expenses = () => {
    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [drawerVisible, setDrawerVisible] = useState(false);
    const [form] = Form.useForm();

    useEffect(() => {
        fetchExpenses();
    }, []);

    const fetchExpenses = async () => {
        setLoading(true);
        try {
            const response = await api.get('/expenses');
            setExpenses(response.data.data.expenses);
        } catch (error) {
            message.error('Failed to fetch expenses');
        } finally {
            setLoading(false);
        }
    };

    const showDrawer = () => {
        form.resetFields();
        form.setFieldsValue({ date: dayjs(), category: 'Maintenance' });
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
            await api.post('/expenses', payload);
            message.success('Expense recorded successfully');
            fetchExpenses();
            onClose();
        } catch (error) {
            message.error(error.response?.data?.message || 'Operation failed');
        }
    };

    const handleDelete = async (id) => {
        try {
            await api.delete(`/expenses/${id}`);
            message.success('Expense deleted successfully');
            fetchExpenses();
        } catch (error) {
            message.error('Failed to delete expense');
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
            title: 'Category',
            dataIndex: 'category',
            key: 'category',
        },
        {
            title: 'Amount',
            dataIndex: 'amount',
            key: 'amount',
            render: (amount) => `₹${amount}`,
            sorter: (a, b) => a.amount - b.amount,
        },
        {
            title: 'Description',
            dataIndex: 'description',
            key: 'description',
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
                <Title level={2} style={{ margin: 0, fontSize: '24px' }}>Expenses</Title>
                <Button type="primary" icon={<PlusOutlined />} onClick={showDrawer}>
                    Add
                </Button>
            </div>

            <Table
                columns={columns}
                dataSource={expenses}
                rowKey="id"
                loading={loading}
                pagination={{ pageSize: 10 }}
                scroll={{ x: 800 }}
            />

            <Drawer
                title="Record New Expense"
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
                        name="category"
                        label="Category"
                        rules={[{ required: true }]}
                    >
                        <Select placeholder="Select category">
                            <Option value="Maintenance">Maintenance</Option>
                            <Option value="Salaries">Salaries</Option>
                            <Option value="Utilities">Utilities (Electricity/Water)</Option>
                            <Option value="Events">Events</Option>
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
                        name="description"
                        label="Description"
                    >
                        <Input.TextArea rows={3} placeholder="Optional description" />
                    </Form.Item>

                    <Form.Item>
                        <Button type="danger" htmlType="submit" block>
                            Save Expense
                        </Button>
                    </Form.Item>
                </Form>
            </Drawer>
        </div>
    );
};

export default Expenses;
