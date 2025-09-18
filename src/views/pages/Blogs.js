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
import BlogService from '../../services/Blog'

export default function Blogs() {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selected, setSelected] = useState([]);
    const [qData, setQData] = useState({ page: 1, limit: 20 });

    const addNewModalRef = useRef();

    const columns = [
        {
            title: "Title",
            dataIndex: "title",
            key: "title",
        },
        {
            title: "Summary",
            dataIndex: "summary",
            key: "summary",
        },
        {
            title: "Content",
            dataIndex: "content",
            key: "content",
            render: (text) => (
                <span>
                    {text.length > 100 ? text.slice(0, 30) + "..." : text}
                </span>
            ),
        },
        {
            title: "Image",
            dataIndex: "imageUrl",
            key: "imageUrl",
            render: (url) => (
                <a href={url} target="_blank" rel="noopener noreferrer" style={{color:"black"}}>
                    View Image
                </a>
            ),
        },
        {
            title: "Visible On Pages",
            dataIndex: "visibleOnPages",
            key: "visibleOnPages",
        },
        {
            title: "Published At",
            dataIndex: "publishedAt",
            key: "publishedAt",
            render: (value) => moment(value).format("DD MMM YYYY"),
        },
        {
            title: "Created At",
            dataIndex: "createdAt",
            key: "createdAt",
            render: (value) => moment(value).format("DD MMM YYYY"),
        },
        {
            title: "Action",
            key: "action",
            width: 70,
            render: (text, row) => (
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
        BlogService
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
        BlogService
            .delete(id)
            .then((res) => {
                message.success(res.message);
                list();
                setSelected([]);
            })
            .catch((err) => message.error(err.message));
    };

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
                    List of Blogs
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
            <AddBlogForm ref={addNewModalRef} {...{ list }} />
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

const AddBlogForm = forwardRef(({ list }, ref) => {
    const [open, setOpen] = useState(false);
    const [data, setData] = useState({});
    const [loading, setLoading] = useState(false);

    const handleChange = (value) => {
        setData((prev) => ({ ...prev, ...value }));
    };

    useImperativeHandle(ref, () => ({
        openForm(blog) {
            setOpen(true);
            setData(blog ? { ...blog } : {});
        },
    }));

    const save = () => {
        setLoading(true);
        BlogService.save(data)
            .then((res) => {
                message.success(res.message || "Blog saved successfully");
                setOpen(false);
                list();
            })
            .catch((err) => message.error(err.message || "Failed to save blog"))
            .finally(() => setLoading(false));
    };

    return (
        <Modal
            title={`${!data.id ? "Add" : "Edit"} Blog`}
            open={open}
            onCancel={() => setOpen(false)}
            footer={[
                <Button key="cancel" onClick={() => setOpen(false)}>
                    Cancel
                </Button>,
                <Button key="save" type="primary" loading={loading} onClick={save}>
                    Save
                </Button>,
            ]}
            destroyOnClose
            maskClosable={false}
            width={800}
        >
            <Spin spinning={loading}>
                <Form layout="vertical" onSubmitCapture={save}>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item label="Title" required>
                                <Input
                                    value={data.title || ""}
                                    placeholder="Enter blog title"
                                    onChange={(e) => handleChange({ title: e.target.value })}
                                />
                            </Form.Item>
                        </Col>

                        <Col span={12}>
                            <Form.Item label="Image URL" required>
                                <Input
                                    value={data.imageUrl || ""}
                                    placeholder="Enter image URL"
                                    onChange={(e) => handleChange({ imageUrl: e.target.value })}
                                />
                            </Form.Item>
                        </Col>

                        <Col span={24}>
                            <Form.Item label="Summary" required>
                                <Input.TextArea
                                    rows={2}
                                    value={data.summary || ""}
                                    placeholder="Enter blog summary"
                                    onChange={(e) => handleChange({ summary: e.target.value })}
                                />
                            </Form.Item>
                        </Col>

                        <Col span={24}>
                            <Form.Item label="Content" required>
                                <Input.TextArea
                                    rows={5}
                                    value={data.content || ""}
                                    placeholder="Enter blog content"
                                    onChange={(e) => handleChange({ content: e.target.value })}
                                />
                            </Form.Item>
                        </Col>

                        <Col span={24}>
                            <Form.Item label="Visible On Pages">
                                <Select
                                    mode="multiple"
                                    allowClear
                                    placeholder="Select pages"
                                    value={data.visibleOnPages ? data.visibleOnPages.split(",") : []}
                                    onChange={(value) =>
                                        handleChange({ visibleOnPages: value.join(",") })
                                    }
                                >
                                    <Select.Option value="home">Home</Select.Option>
                                    <Select.Option value="blogs">Blogs</Select.Option>
                                    <Select.Option value="about">About</Select.Option>
                                </Select>
                            </Form.Item>
                        </Col>
                    </Row>
                </Form>
            </Spin>
        </Modal>
    );
});

