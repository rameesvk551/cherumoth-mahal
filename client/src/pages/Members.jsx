import React, { useEffect, useState } from 'react';
import { Table, Button, Drawer, Form, Input, message, Space, Popconfirm, Typography } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons';
import api from '../services/api';

const { Title } = Typography;

const Members = () => {
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [drawerVisible, setDrawerVisible] = useState(false);
    const [editingMember, setEditingMember] = useState(null);
    const [form] = Form.useForm();
    const [searchText, setSearchText] = useState('');

    useEffect(() => {
        fetchMembers();
    }, []);

    const fetchMembers = async () => {
        setLoading(true);
        try {
            const response = await api.get('/members');
            setMembers(response.data.data.members);
        } catch (error) {
            if (error.response?.status !== 401) // quiet fail on auth error handled by interceptor
                message.error('Failed to fetch members');
        } finally {
            setLoading(false);
        }
    };

    const showDrawer = (member = null) => {
        setEditingMember(member);
        if (member) {
            form.setFieldsValue(member);
        } else {
            form.resetFields();
        }
        setDrawerVisible(true);
    };

    const onClose = () => {
        setDrawerVisible(false);
        setEditingMember(null);
        form.resetFields();
    };

    const onFinish = async (values) => {
        try {
            if (editingMember) {
                await api.patch(`/members/${editingMember.id}`, values);
                message.success('Member updated successfully');
            } else {
                await api.post('/members', values);
                message.success('Member created successfully');
            }
            fetchMembers();
            onClose();
        } catch (error) {
            message.error(error.response?.data?.message || 'Operation failed');
        }
    };

    const handleDelete = async (id) => {
        try {
            await api.delete(`/members/${id}`);
            message.success('Member deleted successfully');
            fetchMembers();
        } catch (error) {
            message.error('Failed to delete member');
        }
    };

    const columns = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            sorter: (a, b) => a.name.localeCompare(b.name),
            filteredValue: [searchText],
            onFilter: (value, record) => {
                return String(record.name).toLowerCase().includes(value.toLowerCase()) ||
                    String(record.phone).toLowerCase().includes(value.toLowerCase());
            }
        },
        {
            title: 'Phone',
            dataIndex: 'phone',
            key: 'phone',
        },
        {
            title: 'Actions',
            key: 'action',
            render: (_, record) => (
                <Space size="middle">
                    <Button icon={<EditOutlined />} size="small" onClick={() => showDrawer(record)}>Edit</Button>
                    <Popconfirm title="Sure to delete?" onConfirm={() => handleDelete(record.id)}>
                        <Button icon={<DeleteOutlined />} size="small" danger>Delete</Button>
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
                <Title level={2} style={{ margin: 0, fontSize: '24px' }}>Members</Title>
                <div style={{ display: 'flex', gap: 8 }}>
                    <Input
                        placeholder="Search..."
                        prefix={<SearchOutlined />}
                        onChange={e => setSearchText(e.target.value)}
                        style={{ width: 150 }}
                    />
                    <Button type="primary" icon={<PlusOutlined />} onClick={() => showDrawer()}>
                        Add
                    </Button>
                </div>
            </div>

            <Table
                columns={columns}
                dataSource={members}
                rowKey="id"
                loading={loading}
                pagination={{ pageSize: 10 }}
                scroll={{ x: 600 }}
            />

            <Drawer
                title={editingMember ? "Edit Member" : "Add New Member"}
                width={360}
                onClose={onClose}
                open={drawerVisible}
                bodyStyle={{ paddingBottom: 80 }}
            >
                <Form layout="vertical" form={form} onFinish={onFinish}>
                    <Form.Item
                        name="name"
                        label="Name"
                        rules={[{ required: true, message: 'Please enter member name' }]}
                    >
                        <Input placeholder="Please enter member name" />
                    </Form.Item>
                    <Form.Item
                        name="phone"
                        label="Phone"
                        rules={[{ required: true, message: 'Please enter phone number' }]}
                    >
                        <Input placeholder="Please enter phone number" />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" block>
                            Submit
                        </Button>
                    </Form.Item>
                </Form>
            </Drawer>
        </div>
    );
};

export default Members;
