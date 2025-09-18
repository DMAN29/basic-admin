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
  EditOutlined,
} from "@ant-design/icons";
import React, {
  useEffect,
  useState,
  useRef,
  useImperativeHandle,
  forwardRef,
} from "react";
import Pagination from "../components/Pagination";
import { useNavigate } from "react-router-dom";
import moment from "moment";
import FeaturedProjectService from "../../services/FeaturedProject";
import { LazyLoadImage } from "react-lazy-load-image-component";

export default function Query() {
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
      title: "Title",
      dataIndex: "title",
    },
    {
      title: "Description",
      dataIndex: "description",
    },
    {
      title: "Section Image",
      dataIndex: "imageUrl",
      render: (url) => (
        <LazyLoadImage
          src={url}
          alt="Section"
          style={{
            width: "100px",
            height: "auto",
            objectFit: "cover",
            borderRadius: 4,
          }}
          effect="blur"
        />
      ),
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
    FeaturedProjectService.list()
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
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  // const deleteData = (id) => {
  //     message.success("Deleted (mock)");
  //     setData((prev) => prev.filter((item) => !id.includes(item._id)));
  //     setSelected([]);
  // };

  const deleteData = (id) => {
    FeaturedProjectService.delete(id)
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
          List of Featured Projects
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
                <Button type="primary" danger icon={<DeleteOutlined />}>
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
      <AddProjectForm ref={addNewModalRef} {...{ list }} />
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
            onChange={(e) => setQData({ ...qData, key: e.target.value })}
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

const AddProjectForm = forwardRef(({ list }, ref) => {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({});
  const [ajxRequesting, setAjxRequesting] = useState(false);

  const handleChange = (value) => {
    setData((prev) => ({ ...prev, ...value }));
  };

  useImperativeHandle(ref, () => ({
    openForm(dt) {
      setOpen(true);
      setData(dt ? { ...dt } : {});
    },
  }));

  const save = () => {
    setAjxRequesting(true);
    FeaturedProjectService.save(data)
      .then((res) => {
        message.success(res.message || "Project saved successfully");
        setOpen(false);
        list();
      })
      .catch((err) => message.error(err.message || "Failed to save project"))
      .finally(() => setAjxRequesting(false));
  };

  return (
    <Modal
      title={`${!data.id ? "Add" : "Edit"} Project`}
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
      width={800}
    >
      <Spin spinning={ajxRequesting}>
        <Form layout="vertical" onSubmitCapture={save}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="Title" required>
                <Input
                  value={data.title || ""}
                  placeholder="Enter project title"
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
              <Form.Item label="Description" required>
                <Input.TextArea
                  rows={3}
                  value={data.description || ""}
                  onChange={(e) =>
                    handleChange({ description: e.target.value })
                  }
                />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item label="Visible On Pages">
                <Select
                  mode="multiple"
                  placeholder="Select pages"
                  value={
                    data.visibleOnPages ? data.visibleOnPages.split(",") : []
                  }
                  onChange={(value) =>
                    handleChange({ visibleOnPages: value.join(",") })
                  }
                  allowClear
                >
                  <Select.Option value="homepage">Homepage</Select.Option>
                  <Select.Option value="services">Services</Select.Option>
                  <Select.Option value="projects">Projects</Select.Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Spin>
    </Modal>
  );
});
