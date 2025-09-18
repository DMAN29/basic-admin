/* eslint-disable react-hooks/exhaustive-deps */
import {
    Table,
    Button,
    Form,
    Row,
    Col,
    Popconfirm,
    Spin,
    Card,
    message,
    Input,
    Image,
    Space,
    Modal,
} from "antd";
import {
    DeleteOutlined,
    EditOutlined,
    EyeOutlined,
    PlusOutlined,
    ArrowLeftOutlined,
} from "@ant-design/icons";
import React, {
    useEffect,
    useState,
    forwardRef,
    useImperativeHandle,
    useRef,
} from "react";
import Pagination from "../components/Pagination";
import { useNavigate } from "react-router-dom";
import UploadImage from "../../utils/UploadImage";
import moment from "moment";

export default function Banner() {
    const navigate = useNavigate();

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selected, setSelected] = useState([]);
    const [qData, setQData] = useState({ page: 1, limit: 20 });

    const addNewModalRef = useRef();

    const columns = [
        {
            title: "Banner Image",
            dataIndex: "image",
            render: (v) => <Image width={100} height={80} src={v} />,
        },
        {
            title: "Uploaded At",
            dataIndex: "createdAt",
            render: (v) =>
                moment(v).format("dddd, MMMM Do YYYY, h:mm:ss a"),
        },
        {
            title: "Action",
            dataIndex: "_id",
            width: 100,
            render: (v, row) => (
                <Space>
                    <Popconfirm
                        title="Are you sure to delete this banner?"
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

                    <Button
                        type="primary"
                        size="small"
                        icon={<EditOutlined />}
                        onClick={() => {
                            addNewModalRef.current.openForm(row);
                        }}
                    />
                    <Button
                        type="primary"
                        size="small"
                        icon={<EyeOutlined />}
                        onClick={() => {
                            addNewModalRef.current.openForm(row);
                        }}
                    />
                </Space>
            ),
        },
    ];

    function list() {
        setLoading(true);

        const staticData = [
            {
                _id: "1",
                image:
                    "https://via.placeholder.com/300x150.png?text=Banner+1",
                createdAt: new Date().toISOString(),
            },
            {
                _id: "2",
                image:
                    "https://via.placeholder.com/300x150.png?text=Banner+2",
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
        setData((prev) => prev.filter((item) => item._id !== id));
        setSelected([]);
    };

    const tableProps = {
        bordered: true,
        loading,
        size: "small",
        showHeader: true,
        footer: () => <Pagination {...{ qData, setQData }} />,
        tableLayout: undefined,
    };

    useEffect(() => {
        list();
    }, [qData.page, qData.limit]);

    return (
        <>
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
                        List of Banners
                    </Space>
                }
                extra={
                    <Row justify="end" gutter={12}>
                        <Col>
                            {selected.length > 0 && (
                                <Popconfirm
                                    title="Are you sure to delete selected banners?"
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
                            )}
                        </Col>
                        <Col>
                            <Button
                                type="primary"
                                icon={<PlusOutlined />}
                                onClick={() => {
                                    addNewModalRef.current.openForm();
                                }}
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
                    scroll={{
                        y: "calc(100vh - 340px)",
                        x: "calc(100vw - 387px)",
                    }}
                    rowSelection={{
                        selectedRowKeys: selected,
                        onChange: setSelected,
                    }}
                />
                <AddForm ref={addNewModalRef} {...{ list }} />
            </Card>
        </>
    );
}

const AddForm = forwardRef(({ list }, ref) => {
    const [open, setOpen] = useState(false);
    const [data, setData] = useState({});
    const [ajxRequesting, setAjxRequesting] = useState(false);

    useImperativeHandle(ref, () => ({
        openForm(dt) {
            setOpen(true);
            setData(dt ? { ...dt } : {});
        },
    }));

    const save = () => {
        setAjxRequesting(true);
        setTimeout(() => {
            message.success("Saved (mock)");
            setOpen(false);
            list();
            setAjxRequesting(false);
        }, 500);
    };

    return (
        <Modal
            title={`${data._id ? "Edit" : "Add"} Banner`}
            style={{ top: 20 }}
            open={open}
            okText="Save"
            onOk={save}
            onCancel={() => setOpen(false)}
            okButtonProps={{ disabled: ajxRequesting }}
            destroyOnClose
            maskClosable={false}
            width={380}
        >
            <Spin spinning={ajxRequesting}>
                <Form layout="vertical">
                    <Row gutter={20} style={{ marginTop: 20 }}>
                        <Col span={24}>
                            <Form.Item label="Upload Cover Image" required>
                                <UploadImage
                                    value={data.image ? [data.image] : []}
                                    count={1}
                                    onChange={(v) =>
                                        setData({
                                            ...data,
                                            image: v?.[0],
                                        })
                                    }
                                    listType="picture-card"
                                />
                            </Form.Item>
                        </Col>
                    </Row>
                </Form>
            </Spin>
        </Modal>
    );
});
