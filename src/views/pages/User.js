/* eslint-disable react-hooks/exhaustive-deps */
import { Table, Button, Form, Row, Col, Popconfirm, Modal, Spin, Card, Space, message, Input, Switch, Select, Tag, Divider, Typography } from 'antd';
import { DeleteOutlined, EditOutlined, LoadingOutlined, EyeOutlined, PlusOutlined, ArrowLeftOutlined, UploadOutlined } from '@ant-design/icons';
import React, { useEffect, useState, forwardRef, useImperativeHandle, useRef } from 'react';
import serviveUser from '../../services/user';
import serviveState from '../../services/state';
import serviceCity from '../../services/city';
import Pagination from '../components/Pagination';
import util from '../../utils/util';
import { useNavigate } from 'react-router-dom';
import UploadImage from '../../utils/UploadImage';
import WalletHistory from './WalletHistory';
import serviveSubAdmin from '../../services/subadmin';

///



export default function Users() {

    const [ar, setAr] = useState({
        viewAccess: util.checkRightAccess('user-view'),
        addAccess: util.checkRightAccess('user-add'),
        editAccess: util.checkRightAccess('user-edit'),
        deleteAccess: util.checkRightAccess('user-delete'),
        viewWalletAccess: util.checkRightAccess('wallet-view'),
    });
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selected, setSelected] = useState([]);
    const [qData, setQData] = useState({ page: 1, limit: 20 });
    const [role, setRole] = useState([]);
    const [state, setState] = useState([]);
    const addNewModalRef = useRef();
    const addWalletRef = useRef()


    const handleWalletClick = (row) => {
        if (row.walletStatus) {
            addWalletRef.current.openForm(row);
        } else {
            message.error('Please Activate User Wallet');
        }
    };

    const columns = [
        {
            title: 'User No.',
            dataIndex: 'userNo',
            width: 90,
        },
        {
            title: 'First Name',
            dataIndex: 'firstName',
            render: (v, row) => (<span>{v} {row?.lastName ? row?.lastName : null} </span>)
            // width: 300,
        },
        {
            title: 'Phone',
            dataIndex: 'phone',
            // width: 300,
        },
        {
            title: 'E-Mail',
            dataIndex: 'email',
            // width: 300,
        },
        {
            title: 'Status',
            dataIndex: 'status',
            width: 65,
            render: isActive => {
                if (isActive) {
                    return <Tag color='green'>Active</Tag>
                } else {
                    return <Tag color='red'>Inactive</Tag>
                }
            },
        },
        {
            title: 'Verified',
            dataIndex: 'isVerified',
            width: 70,
            render: isActive => {
                if (isActive) {
                    return <Tag color='green'>Yes</Tag>
                } else {
                    return <Tag color='red'>No</Tag>
                }
            },
        },
        {
            title: 'Wallet Status',
            dataIndex: 'walletStatus',
            width: 100,
            render: isActive => {
                if (isActive) {
                    return <Tag color='green'>Active</Tag>
                } else {
                    return <Tag color='red'>Inactive</Tag>
                }
            },
        },
        {
            title: 'Wallet History',
            dataIndex: '_id',
            hidden:!ar.viewWalletAccess,
            width: 80,
            render: (v, row) => <Button type="primary" size='small' onClick={() => handleWalletClick(row)}> Wallet </Button>
        },
        {
            title: 'Action',
            dataIndex: '_id',
            width: 70,
            hidden: !ar.addAccess && !ar.editAccess && !ar.deleteAccess && !ar.viewAccess,
            render: (v, row) => {
                return <>
                    {
                        ar.deleteAccess
                            ? <Popconfirm
                                title="Are you sure to delete this Sub-Admin?"
                                onConfirm={() => { deleteData(row._id); }}
                                okText="Yes"
                                cancelText="No"
                            >
                                <Button type="primary" size='small' danger icon={<DeleteOutlined />} />&nbsp;
                            </Popconfirm>
                            : null
                    }

                    {
                        ar.editAccess
                            ? <Button type="primary" size='small' icon={<EditOutlined />} onClick={() => { addNewModalRef.current.openForm(row) }} />
                            : null
                    }
                    {
                        !ar.editAccess && ar.viewAccess
                            ? <Button type="primary" size='small' icon={<EyeOutlined />} onClick={() => { addNewModalRef.current.openForm(row) }} />
                            : null
                    }
                </>
            }
        },
    ].filter(item => !item.hidden);

    function list() {
        if (ar.viewAccess) {
            setLoading(true);
            serviveUser.listUser(qData).then(res => {
                setData(res.data?.map((v) => ({ ...v, key: v._id })));
                setQData({ ...qData, limit: res.extra.limit, page: res.extra.page, total: res.extra.total });
            }).catch(err => { }).finally(() => {
                setLoading(false);
            });
        }
    }

    const deleteData = (id) => {
        serviveUser.deleteUser(id).then(res => {
            message.success(res.message);
            list();
            setSelected([]);
        }).catch(err => {
            message.error(err.message);
        })
    }

    const tableColumns = columns.map((item) => ({ ...item, ellipsis: false }));

    tableColumns[0].fixed = true;
    tableColumns[tableColumns.length - 1].fixed = 'right';

    const tableProps = {
        bordered: true,
        loading,
        size: 'small',
        title: () => <Search {...{ addNewModalRef, selected, deleteData, qData, setQData, list, ar, role }} />,
        showHeader: true,
        footer: () => <Pagination {...{ qData, setQData }} />,
        rowSelection: {
            onChange: (selectedRowKeys) => {
                setSelected(selectedRowKeys);
            },
        },
        tableLayout: undefined,
    };

    useEffect(() => {
        list();
        if (ar.viewAccess) {
            serviveState.list({ isAll: 1 }).then(res => { setState(res.data || []); }).catch(err => { message.error('State data not loaded'); });
        }

    }, [qData.page, qData.limit]);
    console.log("hello access",ar)
    // console.log("hello data",data)

    return (
        <>
            <Card bordered={false} size="small" title={
                <>
                    <Space>
                        <Button type="dashed" danger icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)}>Back</Button>
                        List of Users
                    </Space>

                </>
            }
                extra={
                    <>
                        <Row justify="end" gutter={12}>
                            <Col>
                                {
                                    selected.length && ar.deleteAccess
                                        ? <Popconfirm
                                            title="Are you sure to delete these selected images?"
                                            onConfirm={() => { deleteData(selected); }}
                                            okText="Yes"
                                            cancelText="No"
                                        >
                                            <Button type="primary" danger style={{ float: 'right' }} icon={<DeleteOutlined />}>Delete Selected</Button>
                                        </Popconfirm>
                                        : null
                                }
                            </Col>
                            <Col>
                                {
                                    ar.addAccess
                                        ? <Button type="primary" icon={<PlusOutlined />} onClick={() => { addNewModalRef.current.openForm() }}>Add New</Button>
                                        : null
                                }
                            </Col>
                        </Row>
                    </>
                }>
                <Table
                    {...tableProps}
                    pagination={{ position: ['none'], pageSize: qData.limit }}
                    columns={tableColumns}
                    dataSource={data.length ? data : []}
                    scroll={{ y: 'calc(100vh - 340px)', x: 'calc(100vw - 387px)' }}
                />
                <AddForm ref={addNewModalRef} {...{ list, ar, state }} />
                <WalletModal ref={addWalletRef} />

            </Card>
        </>
    );
};

function Search({ qData, setQData, list, role }) {
    return (
        <Form onSubmitCapture={list}>
            <Row gutter={12}>
                <Col span={6}>
                    <Input placeholder="Search by name / phone" value={qData.key} onChange={e => (setQData({ ...qData, key: e.target.value }))} allowClear />
                </Col>
                <Col span={3}>
                    <Button type="primary" htmlType="submit">Search</Button>
                </Col>
            </Row>
        </Form>
    );
};

const AddForm = forwardRef((props, ref) => {
    const { list, ar, state } = props;
    const [open, setOpen] = useState(false);
    const [data, setData] = useState({});
    const [city, setCity] = useState([]);
    const [ajxRequesting, setAjxRequesting] = useState(false);
    const [subAdmin, setSubAdmin] = useState([]);


    const handleChange = (value) => {
        if (ar.addAccess || ar.editAccess) {
            setData({ ...data, ...value });
        }
    }


    useImperativeHandle(ref, () => ({
        openForm(dt) {
            setOpen(true);
            setData(
                dt
                    ? { ...dt }
                    : { status: true }
            );
        }
    }));

    const save = () => {
        setAjxRequesting(true);
        if (!data?._id) {
            if (data?.password) {
                serviveUser.saveUser(data).then((res) => {
                    message.success(res.message);
                    setOpen(false);
                    list();
                }).catch(err => {
                    if (typeof err.message === 'object') {
                        let dt = err.message[Object.keys(err.message)[0]];
                        message.error(dt);
                    } else {
                        message.error(err.message);
                    }
                }).finally(() => {
                    setAjxRequesting(false);
                });
            } else {
                message.error("Password is Required");
                setAjxRequesting(false);
            }
        } else {
            serviveUser.saveUser(data).then((res) => {
                message.success(res.message);
                setOpen(false);
                list();
            }).catch(err => {
                if (typeof err.message === 'object') {
                    let dt = err.message[Object.keys(err.message)[0]];
                    message.error(dt);
                } else {
                    message.error(err.message);
                }
            }).finally(() => {
                setAjxRequesting(false);
            });
        }

    }

    useEffect(() => {
        if (ar.viewAccess) {
            serviceCity.list({ isAll: 1, stateId: data?.stateId }).then(res => { setCity(res.data || []); }).catch(err => { message.error('City data not loaded'); });
        }

    }, [data?.stateId]);


    useEffect(() => {
        if (ar.viewAccess) {
            serviveSubAdmin.list({ isAll: 1 }).then(res => { setSubAdmin(res.data || []); }).catch(err => { message.error('Sub admin data not loaded'); });
        }
    }, []);
    return (
        <>
            <Modal
                title={(!data._id ? 'Add' : 'Edit') + ' User'}
                style={{ top: 20 }}
                open={open}
                okText="Save"
                onOk={save}
                okButtonProps={{ disabled: ajxRequesting }}
                onCancel={() => { setOpen(false); }}
                destroyOnClose
                maskClosable={false}
                width={1000}
                //    className="app-modal-body-overflow"
                footer={[
                    <Button key="cancel" onClick={() => { setOpen(false); }}>Cancel</Button>,
                      ar.editAccess || ar.addAccess ? <Button key="save" type="primary" onClick={save}>Save</Button> : null
                    // <Button key="save" type="primary" onClick={save}>Save</Button>
                ]}
            >
                <Spin spinning={ajxRequesting} indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />}>
                    <Form layout="vertical">
                        <Row gutter={[12, 0]}>
                            <Col span={12}>
                                <Form.Item label="First Name" required>
                                    <Input placeholder="Aishwary" value={data.firstName} onChange={e => { handleChange({ firstName: e.target.value }) }} />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item label="Last Name" required>
                                    <Input placeholder="Nigam" value={data.lastName} onChange={e => { handleChange({ lastName: e.target.value }) }} />
                                </Form.Item>
                            </Col>

                            <Col span={12}>
                                <Form.Item label="E-Mail" required>
                                    <Input placeholder="aishwary@test.com" value={data.email} onChange={e => { handleChange({ email: e.target.value }) }} />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item label="Contact Number" required>
                                    <Input placeholder="+910000000000" value={data.phone} onChange={e => { handleChange({ phone: e.target.value }) }} />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item label="Address" required>
                                    <Input placeholder="xxxx" value={data.address} onChange={e => { handleChange({ address: e.target.value }) }} />
                                </Form.Item>
                            </Col>

                            <Col span={12}>
                                <Form.Item label="Select State" required>
                                    <Select value={data?.stateId} onChange={(v, option) => { handleChange({ stateId: v }) }}
                                        options={
                                            state?.map(v => (
                                                {
                                                    value: v?._id,
                                                    label: v?.name
                                                }
                                            ))
                                        }
                                    >
                                    </Select>
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item label="Select City" required>
                                    <Select value={data?.cityId} onChange={(v, option) => { handleChange({ cityId: v }) }}
                                        options={
                                            city?.map(v => (
                                                {
                                                    value: v?._id,
                                                    label: v?.name
                                                }
                                            ))
                                        }
                                    >
                                    </Select>
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item label="Pin Code" required>
                                    <Input placeholder="xxxxxx" value={data.pinCode} onChange={e => { handleChange({ pinCode: e.target.value }) }} />
                                </Form.Item>
                            </Col>
                            <Divider orientation="left"> User Documents </Divider>
                            {
                                !data._id ?
                                    <Col span={12}>
                                        <Form.Item label="Set Password" required>
                                            <Input placeholder="*********" type='password' value={data.password} onChange={e => { handleChange({ password: e.target.value }) }} />
                                        </Form.Item>
                                    </Col>
                                    :
                                    <Col span={12}>
                                        <Form.Item label="Update Password" required>
                                            <Input placeholder="*********" type='password' value={data.password} onChange={e => { handleChange({ password: e.target.value }) }} />
                                        </Form.Item>
                                    </Col>
                            }
                            <Col span={12}>
                                <Form.Item label="DCI No" required>
                                    <Input placeholder="Enter DCI No." value={data.dciNo} onChange={e => { handleChange({ dciNo: e.target.value }) }} />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item label="Registration Certificate" required>
                                    <UploadImage
                                        value={data.registration_certificate ? [data.registration_certificate] : []}
                                        onChange={(v, i) => {
                                            setData({ ...data, registration_certificate: v?.[0] });
                                        }}
                                        listType="picture"
                                        uploadButton={
                                            <Tag style={{ width: "100%", padding: 10 }}>
                                                <Button block size="large" type="link" icon={<UploadOutlined />}>Upload Registration Certificate</Button>
                                            </Tag>
                                        }
                                    />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item label="Aadhar Front" required>
                                    <UploadImage
                                        value={data.aadhar_front ? [data.aadhar_front] : []}
                                        onChange={(v, i) => {
                                            setData({ ...data, aadhar_front: v?.[0] });
                                        }}
                                        listType="picture"
                                        uploadButton={
                                            <Tag style={{ width: "100%", padding: 10 }}>
                                                <Button block size="large" type="link" icon={<UploadOutlined />}>Upload Aadhar Front</Button>
                                            </Tag>
                                        }
                                    />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item label="Aadhar Back" required>
                                    <UploadImage
                                        value={data.aadhar_back ? [data.aadhar_back] : []}
                                        onChange={(v, i) => {
                                            setData({ ...data, aadhar_back: v?.[0] });
                                        }}
                                        listType="picture"
                                        uploadButton={
                                            <Tag style={{ width: "100%", padding: 10 }}>
                                                <Button block size="large" type="link" icon={<UploadOutlined />}>Upload Aadhar Back</Button>
                                            </Tag>
                                        }
                                    />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item label="Status" required>
                                    <Select value={data.status} onChange={e => { handleChange({ status: e }) }} >
                                        <Select.Option value={true} >Active</Select.Option>
                                        <Select.Option value={false}>Inactive</Select.Option>
                                    </Select>
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item label="User Verification" required>
                                    <Select value={data.isVerified} onChange={e => { handleChange({ isVerified: e }) }} >
                                        <Select.Option value={true} >Verified</Select.Option>
                                        <Select.Option value={false}>Unverified</Select.Option>
                                    </Select>
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item label="Wallet Status" required>
                                    <Select value={data.walletStatus} onChange={e => { handleChange({ walletStatus: e }) }} >
                                        <Select.Option value={true} >Active</Select.Option>
                                        <Select.Option value={false}>Inactive</Select.Option>
                                    </Select>
                                </Form.Item>
                            </Col>
                            <Divider orientation="left"> Assign Sub-Admin </Divider>
                            <Col span={24}>
                                <Form.Item label="Choose sub admin" required>
                                    <Select value={data?.subAdminId} onChange={(v, option) => { handleChange({ subAdminId: v }) }}
                                        options={
                                            subAdmin?.map(v => (
                                                {
                                                    value: v?._id,
                                                    label: `${v?.firstName} ${v?.lastName ? v?.lastName : null} `
                                                }
                                            ))
                                        }
                                    >
                                    </Select>
                                </Form.Item>
                            </Col>
                        </Row>
                    </Form>
                </Spin>
            </Modal>
        </>
    );
});

const WalletModal = forwardRef((props, ref) => {
    const [open, setOpen] = useState(false);
    const [data, setData] = useState({});

    useImperativeHandle(ref, () => ({
        openForm(dt) {
            setOpen(true);
            setData(dt ? { ...dt } : { status: true });
        }
    }));

    return (
        <>
            <Modal
                title={<>Wallet of <Typography.Text type="danger">{data?.firstName?.toUpperCase()} {data?.lastName ? data?.lastName?.toUpperCase() : null}</Typography.Text></>}
                style={{ top: 20 }}
                open={open}
                onCancel={() => { setOpen(false); }}
                destroyOnClose
                maskClosable={false}
                width={800}
               // className="app-modal-body-overflow"
                footer={[
                    <Button key="cancel" onClick={() => { setOpen(false); }}>Cancel</Button>,
                ]}
            >
                <WalletHistory userId={data._id} />
            </Modal>
        </>
    );
});
