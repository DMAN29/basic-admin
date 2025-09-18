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
} from "antd";
import { DeleteOutlined, ArrowLeftOutlined } from "@ant-design/icons";
import React, { useEffect, useState, useRef } from "react";
import Pagination from "../components/Pagination";
import { useNavigate } from "react-router-dom";
import moment from "moment";

export default function Query() {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selected, setSelected] = useState([]);
    const [qData, setQData] = useState({ page: 1, limit: 20 });

    const addNewModalRef = useRef();

    const columns = [
        {
            title: "First Name",
            dataIndex: "firstName",
            render: (v, row) => (
                <span>
                    {v} {row?.lastName || ""}
                </span>
            ),
        },
        {
            title: "Email",
            dataIndex: "email",
        },
        {
            title: "Message",
            dataIndex: "message",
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
                <Popconfirm
                    title="Are you sure to delete this?"
                    onConfirm={() => deleteData(row._id)}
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
            ),
        },
    ];

    function list() {
        setLoading(true);

        const staticData = [
            {
                _id: "1",
                firstName: "John",
                lastName: "Doe",
                email: "john.doe@example.com",
                message: "This is a sample query",
                createdAt: new Date().toISOString(),
            },
            {
                _id: "2",
                firstName: "Jane",
                lastName: "Smith",
                email: "jane.smith@example.com",
                message: "Need help with the dashboard",
                createdAt: new Date().toISOString(),
            },
        ];

        setTimeout(() => {
            setData(staticData.map((v) => ({ ...v, key: v._id })));
            setQData((prev) => ({
                ...prev,
                total: staticData.length,
            }));
            setLoading(false);
        }, 300);
    }

    const deleteData = (id) => {
        message.success("Deleted (mock)");
        setData((prev) => prev.filter((item) => !id.includes(item._id)));
        setSelected([]);
    };

    const tableColumns = columns.map((item) => ({ ...item, ellipsis: false }));
    tableColumns[0].fixed = true;
    tableColumns[tableColumns.length - 1].fixed = "right";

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
        tableLayout: undefined,
    };

    useEffect(() => {
        list();
    }, [qData.page, qData.limit]);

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
                    List of Queries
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
                </Row>
            }
        >
            <Table
                {...tableProps}
                pagination={{ position: ["none"], pageSize: qData.limit }}
                columns={tableColumns}
                dataSource={data.length ? data : []}
                scroll={{ y: "calc(100vh - 340px)", x: "calc(100vw - 387px)" }}
                rowSelection={{
                    selectedRowKeys: selected,
                    onChange: setSelected,
                }}
            />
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
