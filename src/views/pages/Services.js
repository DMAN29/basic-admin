/* eslint-disable react-hooks/exhaustive-deps */
import {
    Table,
    Button,
    Form,
    Row,
    Col,
    Popconfirm,
    Card,
    message,
    Input,
    Space,
    Modal,
    Select,
    Spin,
    Tag,
} from "antd";
import {
    DeleteOutlined,
    ArrowLeftOutlined,
    PlusOutlined,
    EditOutlined
} from "@ant-design/icons";
import React, { useEffect, useState, useRef, useImperativeHandle, forwardRef } from "react";
import Pagination from "../components/Pagination";
import { useNavigate } from "react-router-dom";
import moment from "moment";
import Services from '../../services/service'
import FeaturedProject from '../../services/FeaturedProject';
import CustomerFeedback from '../../services/CustomerFeedback';

export default function Query() {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selected, setSelected] = useState([]);
    const [qData, setQData] = useState({ page: 1, limit: 20 });
    const [AllfeaturedProjects, setAllFeaturedProjects] = useState([]);
    const [AllCustomerFeedbacks, setAllCustomerFeedbacks]=useState([]);

    const addNewModalRef = useRef();

    const columns = [
        {
            title: "Id",
            dataIndex: "id",
        },
        {
            title: "Title",
            dataIndex: "title",
        },
        {
            title: "Short Description",
            dataIndex: "shortDescription",
        },
        {
            title: "Section Title",
            dataIndex: "sectionTitle",
        },
        {
            title: "Section Description",
            dataIndex: "sectionDescription",
        },
        {
            title: "Section Image Url",
            dataIndex: "sectionImageUrl",
        },
        {
            title: "Featured Project Ids",
            dataIndex: "featuredProjectIds",
        },
        {
            title: "Customer Feedback Ids",
            dataIndex: "customerFeedbackIds",
        },
        {
            title: "Created At",
            dataIndex: "createdAt",
            render: (v, row) => (
                <span>{moment(row?.createdAt).format("DD MMM YYYY")}</span>
            ),
        },
        {
            title: "Action",
            dataIndex: "_id",
            width: 70,
            render: (v, row) => (
                <space>
                    <Popconfirm
                        title="Are you sure to delete this?"
                        onConfirm={() => deleteData(row.id)}
                        okText="Yes"
                        cancelText="No"
                    >
                        <Button
                            type="primary"
                            size="small"
                            danger
                            icon={<DeleteOutlined />}
                        />
                    </Popconfirm>
                    <Button
                        type="primary"
                        size="small"
                        icon={<EditOutlined />}
                        onClick={() => addNewModalRef.current.openForm(row)}
                    />
                </space>
            ),
        },
    ];

    const list = () => {
        setLoading(true);
        Services
            .list()
            .then((res) => {
                console.log(res);
                setData(res.map((v) => ({ ...v, key: v.id })));

                setQData({
                    ...qData,
                    // limit: res.extra.limit,
                    // page: res.extra.page,
                    // total: res.extra.total,
                });
            })
            .catch(() => { })
            .finally(() => setLoading(false));
    };

    // const deleteData = (id) => {
    //     message.success("Deleted (mock)");
    //     setData((prev) => prev.filter((item) => !id.includes(item._id)));
    //     setSelected([]);
    // };

    const deleteData = (id) => {
        Services
            .delete(id)
            .then((res) => {
                message.success(res.message);
                list();
                setSelected([]);
            })
            .catch((err) => message.error(err.message));
    };

    useEffect(() => {
        FeaturedProject.list()
            .then((res) => {
                setAllFeaturedProjects(
                    res?.map((item) => ({
                        id: item.id,
                        title: item.title,
                    }))
                );
            })
            .catch((err) => {
                console.error("Failed to featured Projects:", err);
            });
    }, []);

    useEffect(() => {
        CustomerFeedback.list()
            .then((res) => {
                setAllCustomerFeedbacks(
                    res?.map((item) => ({
                        id: item.id,
                        name: item.name,
                    }))
                );
            })
            .catch((err) => {
                console.error("Failed to featured Projects:", err);
            });
    }, []);

    useEffect(() => {
        list();
    }, []);

    const tableProps = {
        bordered: true,
        loading,
        size: "small",
        title: () => (
            <Search
                {...{
                    addNewModalRef,
                    selected,
                    deleteData,
                    qData,
                    setQData,
                    list,
                }}
            />
        ),
        showHeader: true,
        footer: () => <Pagination {...{ qData, setQData }} />,
    };

    return (
        <Card
            bordered={false}
            size="small"
            title={
                <Space>
                    <Button
                        type="dashed"
                        danger
                        icon={<ArrowLeftOutlined />}
                        onClick={() => navigate(-1)}
                    >
                        Back
                    </Button>
                    List of Services
                </Space>
            }
            extra={
                <Row justify="end" gutter={12}>
                    <Col>
                        {selected.length ? (
                            <Popconfirm
                                title="Are you sure to delete these selected items?"
                                onConfirm={() => deleteData(selected)}
                                okText="Yes"
                                cancelText="No"
                            >
                                <Button
                                    type="primary"
                                    danger
                                    icon={<DeleteOutlined />}
                                >
                                    Delete Selected
                                </Button>
                            </Popconfirm>
                        ) : null}
                    </Col>
                    <Col>
                        <Button
                            type="primary"
                            icon={<PlusOutlined />}
                            onClick={() => addNewModalRef.current.openForm()}
                        >
                            Add New
                        </Button>
                    </Col>
                </Row>
            }
        >

            <Table
                {...tableProps}
                pagination={{ position: ["none"], pageSize: qData.limit }}
                columns={columns}
                dataSource={data.length ? data : []}
                scroll={{ y: "calc(100vh - 340px)", x: "calc(100vw - 387px)" }}
                rowSelection={{
                    selectedRowKeys: selected,
                    onChange: setSelected,
                }}
            />
            <AddServiceForm ref={addNewModalRef} {...{ list, AllfeaturedProjects, AllCustomerFeedbacks }} />
        </Card>
    );

}

function Search({ qData, setQData, list }) {
    return (
        <Form onSubmitCapture={list}>
            <Row gutter={12}>
                <Col span={6}>
                    <Input
                        placeholder="Search by name or email"
                        value={qData.key}
                        onChange={(e) =>
                            setQData({ ...qData, key: e.target.value })
                        }
                        allowClear
                    />
                </Col>
                <Col span={3}>
                    <Button type="primary" htmlType="submit">
                        Search
                    </Button>
                </Col>
            </Row>
        </Form>
    );
}

const AddServiceForm = forwardRef(({ list, AllfeaturedProjects, AllCustomerFeedbacks }, ref) => {
    const [open, setOpen] = useState(false);
    const [data, setData] = useState({});
    const [ajxRequesting, setAjxRequesting] = useState(false);

    const handleChange = (value) => {
        const updated = { ...data };
        Object.entries(value).forEach(([k, v]) => {
            const keys = k.split(".");
            let target = updated;
            for (let i = 0; i < keys.length; i++) {
                if (i === keys.length - 1) {
                    target[keys[i]] = v;
                } else {
                    if (!target[keys[i]]) {
                        target[keys[i]] = {};
                    }
                    target = target[keys[i]];
                }
            }
        });
        setData(updated);
    };

    useImperativeHandle(ref, () => ({
        openForm(dt) {
            setOpen(true);
            setData(dt ? { ...dt } : { status: true });
        },
    }));

    const save = () => {
        setAjxRequesting(true);
        Services.save(data)
            .then((res) => {
                message.success(res.message || "Service saved successfully");
                setOpen(false);
                list();
            })
            .catch((err) => message.error(err.message || "Failed to save"))
            .finally(() => setAjxRequesting(false));
    };

    useEffect(() => {
        if (!data._id && data.title) {
            setData({ ...data, slug: data.title.replace(/\s+/g, "-").toLowerCase() });
        }
    }, [data.title]);

    return (
        <Modal
            title={`${!data._id ? "Add" : "Edit"} Service`}
            open={open}
            onCancel={() => setOpen(false)}
            footer={[
                <Button key="cancel" onClick={() => setOpen(false)}>
                    Cancel
                </Button>,
                <Button
                    key="save"
                    type="primary"
                    loading={ajxRequesting}
                    onClick={save}
                >
                    Save
                </Button>,
            ]}
            maskClosable={false}
            destroyOnClose
            width={1000}
        >
            <Spin spinning={ajxRequesting}>
                <Form layout="vertical" onSubmitCapture={save}>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item label="Title" required>
                                <Input
                                    value={data.title || ""}
                                    placeholder="Enter service title"
                                    onChange={(e) =>
                                        handleChange({ title: e.target.value })
                                    }
                                />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item label="Slug" required>
                                <Input
                                    value={data.slug || ""}
                                    placeholder="Auto-generated slug"
                                    onChange={(e) =>
                                        setData({ ...data, slug: e.target.value })
                                    }
                                />
                            </Form.Item>
                        </Col>

                        <Col span={24}>
                            <Form.Item label="Short Description" required>
                                <Input.TextArea
                                    rows={2}
                                    value={data.shortDescription || ""}
                                    onChange={(e) =>
                                        handleChange({ shortDescription: e.target.value })
                                    }
                                />
                            </Form.Item>
                        </Col>

                        <Col span={12}>
                            <Form.Item label="Section Title" required>
                                <Input
                                    value={data.sectionTitle || ""}
                                    onChange={(e) =>
                                        handleChange({ sectionTitle: e.target.value })
                                    }
                                />
                            </Form.Item>
                        </Col>

                        <Col span={12}>
                            <Form.Item label="Section Image URL" required>
                                <Input
                                    value={data.sectionImageUrl || ""}
                                    onChange={(e) =>
                                        handleChange({ sectionImageUrl: e.target.value })
                                    }
                                />
                            </Form.Item>
                        </Col>

                        <Col span={24}>
                            <Form.Item label="Section Description" required>
                                <Input.TextArea
                                    rows={3}
                                    value={data.sectionDescription || ""}
                                    onChange={(e) =>
                                        handleChange({ sectionDescription: e.target.value })
                                    }
                                />
                            </Form.Item>
                        </Col>

                        <Col span={12}>
                            <Form.Item label="Featured Project IDs (comma separated)">
                                {/* <Input
                                    value={data.featuredProjectIds || ""}
                                    onChange={(e) =>
                                        handleChange({ featuredProjectIds: e.target.value })
                                    }
                                /> */}
                                <Select
                                    mode="multiple"
                                    placeholder="Select Featured Projects"
                                    value={
                                        data.featuredProjectIds
                                            ? data.featuredProjectIds.split(",").map((id) => id.trim())
                                            : []
                                    }
                                    onChange={(value) =>
                                        handleChange({ featuredProjectIds: value.join(",") })
                                    }
                                    allowClear
                                >
                                    {AllfeaturedProjects.map((featureProject) => (
                                        <Select.Option key={featureProject.id} value={String(featureProject.id)}>
                                            {featureProject.title}
                                        </Select.Option>
                                    ))}
                                </Select>
                            </Form.Item>
                        </Col>

                        <Col span={12}>
                            <Form.Item label="Customer Feedback IDs (comma separated)">
                                {/* <Input
                                    value={data.customerFeedbackIds || ""}
                                    onChange={(e) =>
                                        handleChange({ customerFeedbackIds: e.target.value })
                                    }
                                /> */}
                                <Select
                                    mode="multiple"
                                    placeholder="Select Featured Projects"
                                    value={
                                        data.customerFeedbackIds
                                            ? data.customerFeedbackIds.split(",").map((id) => id.trim())
                                            : []
                                    }
                                    onChange={(value) =>
                                        handleChange({ customerFeedbackIds: value.join(",") })
                                    }
                                    allowClear
                                >
                                    {AllCustomerFeedbacks.map((CustomerFeedback) => (
                                        <Select.Option key={CustomerFeedback.id} value={String(CustomerFeedback.id)}>
                                            {CustomerFeedback.name}
                                        </Select.Option>
                                    ))}
                                </Select>
                            </Form.Item>
                        </Col>
                    </Row>
                </Form>
            </Spin>
        </Modal>
    );
});

