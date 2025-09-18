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
import TeamService from '../../services/Team';

export default function Team() {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selected, setSelected] = useState([]);
    const [qData, setQData] = useState({ page: 1, limit: 20 });

    const addNewModalRef = useRef();

    const columns = [
        {
            title: "ID",
            dataIndex: "id",
        },
        {
            title: "Employee ID",
            dataIndex: "empId",
        },
        {
            title: "Name",
            dataIndex: "name",
        },
        {
            title: "Designation",
            dataIndex: "designation",
        },
        {
            title: "Image",
            dataIndex: "imageUrl",
            render: (url) => (
                <a href={url} target="_blank" rel="noopener noreferrer" style={{color:"black"}}>
                    <img
                        src={url}
                        alt="Profile"
                        style={{ width: 60, height: 40, objectFit: "cover", borderRadius: 4 }}
                    />
                </a>
            ),
        },
        {
            title: "LinkedIn",
            dataIndex: "linkedinUrl",
            render: (url) => (
                <a href={url} target="_blank" rel="noopener noreferrer" style={{color:"black"}}>
                    LinkedIn
                </a>
            ),
        },
        {
            title: "Twitter",
            dataIndex: "twitterUrl",
            render: (url) => (
                <a href={url} target="_blank" rel="noopener noreferrer" style={{color:"black"}}>
                    Twitter
                </a>
            ),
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
            title: "Bio",
            dataIndex: "bio",
        },
        {
            title: "Visible On Pages",
            dataIndex: "visibleOnPages",
        },
        {
            title: "Active",
            dataIndex: "isActive",
            render: (value) => (value ? "Yes" : "No"),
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
            dataIndex: "action",
            render: (_, row) => (
                <Space>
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
                </Space>
            ),
        },
    ];

    const list = () => {
        setLoading(true);
        TeamService
            .list()
            .then((res) => {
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

    const deleteData = (id) => {
        TeamService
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
            <AddMemberForm ref={addNewModalRef} {...{ list }} />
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

const AddMemberForm = forwardRef(({ list }, ref) => {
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
    TeamService.save(data) // ← Replace with your actual save service
      .then((res) => {
        message.success(res.message || "Member saved successfully");
        setOpen(false);
        list(); // refresh list after saving
      })
      .catch((err) => {
        message.error(err.message || "Failed to save member");
      })
      .finally(() => setAjxRequesting(false));
  };

  return (
    <Modal
      title={`${!data.id ? "Add" : "Edit"} Team Member`}
      open={open}
      onCancel={() => setOpen(false)}
      footer={[
        <Button key="cancel" onClick={() => setOpen(false)}>
          Cancel
        </Button>,
        <Button key="save" type="primary" loading={ajxRequesting} onClick={save}>
          Save
        </Button>,
      ]}
      maskClosable={false}
      destroyOnClose
      width={800}
    >
      <Spin spinning={ajxRequesting}>
        <Form layout="vertical" onSubmitCapture={save}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="Employee ID" required>
                <Input
                  value={data.empId || ""}
                  onChange={(e) => handleChange({ empId: e.target.value })}
                  placeholder="EMP001"
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Name" required>
                <Input
                  value={data.name || ""}
                  onChange={(e) => handleChange({ name: e.target.value })}
                  placeholder="John Doe"
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item label="Designation" required>
                <Input
                  value={data.designation || ""}
                  onChange={(e) => handleChange({ designation: e.target.value })}
                  placeholder="UI/UX Designer"
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item label="Image URL">
                <Input
                  value={data.imageUrl || ""}
                  onChange={(e) => handleChange({ imageUrl: e.target.value })}
                  placeholder="https://image.com/avatar.jpg"
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item label="LinkedIn URL">
                <Input
                  value={data.linkedinUrl || ""}
                  onChange={(e) => handleChange({ linkedinUrl: e.target.value })}
                  placeholder="https://linkedin.com/in/username"
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item label="Twitter URL">
                <Input
                  value={data.twitterUrl || ""}
                  onChange={(e) => handleChange({ twitterUrl: e.target.value })}
                  placeholder="https://x.com/username"
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item label="Email">
                <Input
                  value={data.email || ""}
                  onChange={(e) => handleChange({ email: e.target.value })}
                  placeholder="user@example.com"
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item label="Phone">
                <Input
                  value={data.phone || ""}
                  onChange={(e) => handleChange({ phone: e.target.value })}
                  placeholder="9876543210"
                />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item label="Bio">
                <Input.TextArea
                  rows={3}
                  value={data.bio || ""}
                  onChange={(e) => handleChange({ bio: e.target.value })}
                  placeholder="Short bio about the member"
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item label="Active">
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
