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
import ContactUsServices from '../../services/ContactUs'

export default function ContactUs() {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selected, setSelected] = useState([]);
    const [qData, setQData] = useState({ page: 1, limit: 20 });

    const addNewModalRef = useRef();

    const columns = [
        {
            title: "Id",
            dataIndex: "id",
        },
        {
            title: "Name",
            dataIndex: "name",
        },
        {
            title: "Email",
            dataIndex: "email",
        },
        {
            title: "Phone",
            dataIndex: "phone",
        },
        {
            title: "Company",
            dataIndex: "company",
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
            title: "Updated At",
            dataIndex: "updatedAt",
            render: (v, row) => (
                <span>{moment(row?.updatedAt).format("DD MMM YYYY")}</span>
            ),
        },
    ];

    const list = () => {
        setLoading(true);
        ContactUsServices
            .list()
            .then((res) => {
                console.log(res);
                setData(res.data.map((v) => ({ ...v, key: v.id })));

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

    // const deleteData = (id) => {
    //     Services
    //         .delete(id)
    //         .then((res) => {
    //             message.success(res.message);
    //             list();
    //             setSelected([]);
    //         })
    //         .catch((err) => message.error(err.message));
    // };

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
                    // deleteData,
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
                    List of ContactUs
                </Space>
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