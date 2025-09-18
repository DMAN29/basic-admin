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
    Switch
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
import CustomerFeedbackService from '../../services/CustomerFeedback'
import FeaturedProject from '../../services/FeaturedProject';
import CustomerFeedback from '../../services/CustomerFeedback';

export default function Query() {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selected, setSelected] = useState([]);
    const [qData, setQData] = useState({ page: 1, limit: 20 });
    const [AllfeaturedProjects, setAllFeaturedProjects] = useState([]);
    const [AllCustomerFeedbacks, setAllCustomerFeedbacks] = useState([]);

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
            title: "Comment",
            dataIndex: "comment",
        },
        {
            title: "Image",
            dataIndex: "imageUrl",
            render: (v, row) => (
                <img
                    src={row.imageUrl}
                    alt={row.name}
                    style={{ width: 50, height: 50, objectFit: "cover", borderRadius: "50%" }}
                />
            ),
        },
        {
            title: "Rating",
            dataIndex: "rating",
        },
        {
            title: "Is Active",
            dataIndex: "isActive",
            render: (v, row) => <span>{row.isActive ? "Yes" : "No"}</span>,
        },
        {
            title: "Visible On Pages",
            dataIndex: "visibleOnPages",
            render: (v, row) => <span>{row.visibleOnPages ?? "N/A"}</span>,
        },
        {
            title: "Created At",
            dataIndex: "createdAt",
            render: (v, row) => (
                <span>{moment(row.createdAt).format("DD MMM YYYY")}</span>
            ),
        },
        {
            title: "Updated At",
            dataIndex: "updatedAt",
            render: (v, row) => (
                <span>{moment(row.updatedAt).format("DD MMM YYYY")}</span>
            ),
        },
        {
            title: "Action",
            dataIndex: "id",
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
        CustomerFeedbackService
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
        CustomerFeedbackService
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
            <AddCustomerFeedbackForm ref={addNewModalRef} {...{ list }} />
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

const AddCustomerFeedbackForm = forwardRef(({ list }, ref) => {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({});
  const [ajxRequesting, setAjxRequesting] = useState(false);

  const handleChange = (value) => {
    setData((prev) => ({ ...prev, ...value }));
  };

  useImperativeHandle(ref, () => ({
    openForm(dt) {
      setOpen(true);
      setData(dt ? { ...dt } : { isActive: true });
    },
  }));

  const save = () => {
    setAjxRequesting(true);
    CustomerFeedbackService.save(data)
      .then((res) => {
        message.success(res.message || "Feedback saved successfully");
        setOpen(false);
        list();
      })
      .catch((err) => {
        message.error(err.message || "Failed to save feedback");
      })
      .finally(() => setAjxRequesting(false));
  };

  return (
    <Modal
      title={`${!data.id ? "Add" : "Edit"} Customer Feedback`}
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
      width={700}
    >
      <Spin spinning={ajxRequesting}>
        <Form layout="vertical" onSubmitCapture={save}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="Name" required>
                <Input
                  value={data.name || ""}
                  placeholder="Enter name"
                  onChange={(e) => handleChange({ name: e.target.value })}
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item label="Image URL" required>
                <Input
                  value={data.imageUrl || ""}
                  placeholder="https://example.com/image.jpg"
                  onChange={(e) => handleChange({ imageUrl: e.target.value })}
                />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item label="Comment" required>
                <Input.TextArea
                  rows={3}
                  value={data.comment || ""}
                  placeholder="Enter feedback comment"
                  onChange={(e) => handleChange({ comment: e.target.value })}
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item label="Rating (out of 5)" required>
                <Input
                  type="number"
                  min={0}
                  max={5}
                  step={0.1}
                  value={data.rating || ""}
                  onChange={(e) => handleChange({ rating: e.target.value })}
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item label="Is Active">
                <Switch
                  checked={data.isActive}
                  onChange={(checked) => handleChange({ isActive: checked })}
                />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Spin>
    </Modal>
  );
});


