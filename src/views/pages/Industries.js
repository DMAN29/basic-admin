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
import Industries from '../../services/industry'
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

  // const columns = [
  //     {
  //         title: "Title",
  //         dataIndex: "title",
  //     },
  //     {
  //         title: "SubTitle",
  //         dataIndex: "subtitle",
  //     },
  //     {
  //         title: "Short Description",
  //         dataIndex: "shortDescription",
  //     },
  //     {
  //         title: "Section Title",
  //         dataIndex: "sectionTitle",
  //     },
  //     {
  //         title: "Section Description",
  //         dataIndex: "sectionDescription",
  //     },
  //     {
  //         title: "Section Image",
  //         dataIndex: "sectionImageUrl",
  //         render: (url) =>
  //             url ? <img src={url} alt="section" style={{ width: 80, height: 50, objectFit: 'cover' }} /> : "N/A"
  //     },
  //     {
  //         title: "Featured Projects",
  //         dataIndex: "featuredProjects",
  //         render: (projects) =>
  //             projects && projects.length
  //                 ? projects.map((p) => <Tag key={p.id}>{p.title}</Tag>)
  //                 : "None"
  //     },
  //     {
  //         title: "Customer Feedbacks",
  //         dataIndex: "customerFeedbacks",
  //         render: (feedbacks) =>
  //             feedbacks && feedbacks.length
  //                 ? feedbacks.map((f) => (
  //                     <Tag key={f.id}>
  //                         {f.name} ({f.rating}⭐)
  //                     </Tag>
  //                 ))
  //                 : "None"
  //     },
  //     {
  //         title: "Offers",
  //         dataIndex: "offers",
  //         render: (offers) =>
  //             offers && offers.length
  //                 ? offers.map((o) => <Tag key={o.id}>{o.title}</Tag>)
  //                 : "None"
  //     },
  //     {
  //         title: "Created At",
  //         dataIndex: "createdAt",
  //         render: (v) => <span>{moment(v).format("DD MMM YYYY")}</span>,
  //     },
  //     {
  //         title: "Action",
  //         dataIndex: "_id",
  //         width: 100,
  //         render: (v, row) => (
  //             <Space>
  //                 <Popconfirm
  //                     title="Are you sure to delete this?"
  //                     onConfirm={() => deleteData(row.id)}
  //                     okText="Yes"
  //                     cancelText="No"
  //                 >
  //                     <Button
  //                         type="primary"
  //                         size="small"
  //                         danger
  //                         icon={<DeleteOutlined />}
  //                     />
  //                 </Popconfirm>
  //                 <Button
  //                     type="primary"
  //                     size="small"
  //                     icon={<EditOutlined />}
  //                     onClick={() => addNewModalRef.current.openForm(row)}
  //                 />
  //             </Space>
  //         ),
  //     },
  // ];


  // const list = () => {
  //     setLoading(true);
  //     Industries
  //         .list()
  //         .then((res) => {
  //             console.log(res);
  //             setData(res.map((v) => ({ ...v, key: v.id })));

  //             setQData({
  //                 ...qData,
  //                 // limit: res.extra.limit,
  //                 // page: res.extra.page,
  //                 // total: res.extra.total,
  //             });
  //         })
  //         .catch(() => { })
  //         .finally(() => setLoading(false));
  // };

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
      title: "SubTitle",
      dataIndex: "subtitle",
    },
    {
      title: "Description Title",
      dataIndex: "descriptionTitle",
    },
    {
      title: "Description",
      dataIndex: "description",
    },
    {
      title: "Image",
      dataIndex: "imageUrl",
      render: (url) =>
        url ? (
          <img src={url} alt="desc" style={{ width: 80, height: 50, objectFit: 'cover' }} />
        ) : (
          "N/A"
        ),
    },
    {
      title: "Key Feature Title",
      dataIndex: "keyFeatureTitle",
    },
    {
      title: "Key Feature Subtitle",
      dataIndex: "keyFeatureSubtitle",
    },
    {
      title: "Visible On Pages",
      dataIndex: "visibleOnPages",
    },
    {
      title: "Offers",
      dataIndex: "IndustryOffers",
      render: (offers) =>
        offers?.length ? offers.map((o) => <Tag key={o.id}>{o.title}</Tag>) : "None",
    },
    // {
    //   title: "Featured Projects",
    //   dataIndex: "featuredProjects",
    //   render: (projects) =>
    //     projects?.length ? projects.map((p) => <Tag key={p.id}>{p.title}</Tag>) : "None",
    // },
    // {
    //   title: "Customer Feedbacks",
    //   dataIndex: "customerFeedbacks",
    //   render: (feedbacks) =>
    //     feedbacks?.length
    //       ? feedbacks.map((f) => (
    //         <Tag key={f.id}>
    //           {f.name} ({f.rating}⭐)
    //         </Tag>
    //       ))
    //       : "None",
    // },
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
      render: (v) => <span>{moment(v).format("DD MMM YYYY")}</span>,
    },
    {
      title: "Action",
      dataIndex: "id",
      width: 100,
      render: (v, row) => (
        <Space>
          <Popconfirm
            title="Are you sure to delete this?"
            onConfirm={() => deleteData(row.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button type="primary" size="small" danger icon={<DeleteOutlined />} />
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
    Industries.list()
      .then((res) => {
        console.log("API response", res);

        const parsed = res.map((item) => {
          const description = JSON.parse(item.descriptionBlock || "{}");
          const keyFeatures = JSON.parse(item.keyFeaturesBlock || "{}");

          return {
            ...item,
            key: item.id,
            descriptionTitle: description.title || "",
            description: description.description || "",
            imageUrl: description.imageUrl || "",
            keyFeatureTitle: keyFeatures.title || "",
            keyFeatureSubtitle: keyFeatures.subtitle || "",
          };
        });

        setData(parsed);

        setQData({
          ...qData,
          // Update pagination if needed
        });
      })
      .catch((err) => {
        console.error("Error fetching industries:", err);
      })
      .finally(() => setLoading(false));
  };



  // const deleteData = (id) => {
  //     message.success("Deleted (mock)");
  //     setData((prev) => prev.filter((item) => !id.includes(item._id)));
  //     setSelected([]);
  // };

  const deleteData = (id) => {
    Industries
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
          List of Industries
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
      <AddIndustryForm ref={addNewModalRef} {...{ list, AllfeaturedProjects, AllCustomerFeedbacks }} />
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

// const AddIndustryForm = forwardRef(({ list }, ref) => {
//   const [open, setOpen] = useState(false);
//   const [data, setData] = useState({});
//   const [ajxRequesting, setAjxRequesting] = useState(false);

//   const handleChange = (value) => {
//     const updated = { ...data };
//     Object.entries(value).forEach(([k, v]) => {
//       const keys = k.split(".");
//       let target = updated;
//       for (let i = 0; i < keys.length; i++) {
//         if (i === keys.length - 1) {
//           target[keys[i]] = v;
//         } else {
//           if (!target[keys[i]]) {
//             target[keys[i]] = {};
//           }
//           target = target[keys[i]];
//         }
//       }
//     });
//     setData(updated);
//   };

//   useImperativeHandle(ref, () => ({
//     openForm(dt) {
//       setOpen(true);
//       setData(dt ? { ...dt } : { isActive: true });
//     },
//   }));

//   const save = () => {
//     setAjxRequesting(true);
//     Industries.save(data)
//       .then((res) => {
//         message.success(res.message || "Industry saved successfully");
//         setOpen(false);
//         list();
//       })
//       .catch((err) => message.error(err.message || "Failed to save"))
//       .finally(() => setAjxRequesting(false));
//   };

//   useEffect(() => {
//     if (!data.id && data.title) {
//       setData({ ...data, slug: data.title.replace(/\s+/g, "-").toLowerCase() });
//     }
//   }, [data.title]);

//   return (
//     <Modal
//       title={`${!data.id ? "Add" : "Edit"} Industry`}
//       open={open}
//       onCancel={() => setOpen(false)}
//       footer={[
//         <Button key="cancel" onClick={() => setOpen(false)}>
//           Cancel
//         </Button>,
//         <Button key="save" type="primary" loading={ajxRequesting} onClick={save}>
//           Save
//         </Button>,
//       ]}
//       maskClosable={false}
//       destroyOnClose
//       width={1000}
//     >
//       <Spin spinning={ajxRequesting}>
//         <Form layout="vertical" onSubmitCapture={save}>
//           <Row gutter={16}>
//             <Col span={12}>
//               <Form.Item label="Title" required>
//                 <Input
//                   value={data.title || ""}
//                   onChange={(e) => handleChange({ title: e.target.value })}
//                   placeholder="Enter title"
//                 />
//               </Form.Item>
//             </Col>
//             <Col span={12}>
//               <Form.Item label="Slug" required>
//                 <Input
//                   value={data.slug || ""}
//                   onChange={(e) => setData({ ...data, slug: e.target.value })}
//                   placeholder="Auto-generated slug"
//                 />
//               </Form.Item>
//             </Col>
//             <Col span={24}>
//               <Form.Item label="Subtitle">
//                 <Input
//                   value={data.subtitle || ""}
//                   onChange={(e) => handleChange({ subtitle: e.target.value })}
//                 />
//               </Form.Item>
//             </Col>

//             {/* Description Block */}
//             <Col span={8}>
//               <Form.Item label="Overview Title">
//                 <Input
//                   value={data.descriptionBlock?.title || ""}
//                   onChange={(e) =>
//                     handleChange({ "descriptionBlock.title": e.target.value })
//                   }
//                 />
//               </Form.Item>
//             </Col>
//             <Col span={8}>
//               <Form.Item label="Overview Description">
//                 <Input
//                   value={data.descriptionBlock?.description || ""}
//                   onChange={(e) =>
//                     handleChange({ "descriptionBlock.description": e.target.value })
//                   }
//                 />
//               </Form.Item>
//             </Col>
//             <Col span={8}>
//               <Form.Item label="Overview Image URL">
//                 <Input
//                   value={data.descriptionBlock?.imageUrl || ""}
//                   onChange={(e) =>
//                     handleChange({ "descriptionBlock.imageUrl": e.target.value })
//                   }
//                 />
//               </Form.Item>
//             </Col>

//             {/* Key Features Block */}
//             <Col span={12}>
//               <Form.Item label="Key Features Title">
//                 <Input
//                   value={data.keyFeaturesBlock?.title || ""}
//                   onChange={(e) =>
//                     handleChange({ "keyFeaturesBlock.title": e.target.value })
//                   }
//                 />
//               </Form.Item>
//             </Col>
//             <Col span={12}>
//               <Form.Item label="Key Features Subtitle">
//                 <Input
//                   value={data.keyFeaturesBlock?.subtitle || ""}
//                   onChange={(e) =>
//                     handleChange({ "keyFeaturesBlock.subtitle": e.target.value })
//                   }
//                 />
//               </Form.Item>
//             </Col>

//             <Col span={24}>
//               <Form.Item label="Visible On Pages (comma separated)">
//                 <Input
//                   value={data.visibleOnPages || ""}
//                   onChange={(e) => handleChange({ visibleOnPages: e.target.value })}
//                 />
//               </Form.Item>
//             </Col>

//             <Col span={24}>
//               <Form.Item label="Active Status">
//                 <Select
//                   value={data.isActive}
//                   onChange={(e) => handleChange({ isActive: e })}
//                 >
//                   <Select.Option value={true}>Active</Select.Option>
//                   <Select.Option value={false}>Inactive</Select.Option>
//                 </Select>
//               </Form.Item>
//             </Col>
//           </Row>
//         </Form>
//       </Spin>
//     </Modal>
//   );
// });

const AddIndustryForm = forwardRef(({ list, AllfeaturedProjects, AllCustomerFeedbacks }, ref) => {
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

  // useImperativeHandle(ref, () => ({
  //   openForm(dt) {
  //     setOpen(true);
  //     setData(dt ? { ...dt } : { isActive: true, keyFeaturesBlock: { features: [] } });
  //   },
  // }));

  useImperativeHandle(ref, () => ({
    openForm(dt) {
      if (dt) {
        const parsed = {
          ...dt,
          descriptionBlock: dt.descriptionBlock ? JSON.parse(dt.descriptionBlock) : {},
          keyFeaturesBlock: dt.keyFeaturesBlock
            ? {
              ...JSON.parse(dt.keyFeaturesBlock),
              features: JSON.parse(dt.keyFeaturesBlock)?.features || [],
            }
            : { features: [] },
        };
        setData(parsed);
      } else {
        setData({ isActive: true, keyFeaturesBlock: { features: [] } });
      }
      setOpen(true);
    },
  }));


  const addFeature = () => {
    const features = data.keyFeaturesBlock?.features || [];
    const updated = [...features, { title: "", description: "" }];
    handleChange({ "keyFeaturesBlock.features": updated });
  };

  const updateFeature = (index, field, value) => {
    const features = [...(data.keyFeaturesBlock?.features || [])];
    features[index][field] = value;
    handleChange({ "keyFeaturesBlock.features": features });
  };

  const removeFeature = (index) => {
    const features = [...(data.keyFeaturesBlock?.features || [])];
    features.splice(index, 1);
    handleChange({ "keyFeaturesBlock.features": features });
  };

  const save = () => {
    setAjxRequesting(true);
    Industries.save(data)
      .then((res) => {
        message.success(res.message || "Industry saved successfully");
        setOpen(false);
        list();
      })
      .catch((err) => message.error(err.message || "Failed to save"))
      .finally(() => setAjxRequesting(false));
  };

  useEffect(() => {
    if (!data.id && data.title) {
      setData({ ...data, slug: data.title.replace(/\s+/g, "-").toLowerCase() });
    }
  }, [data.title]);

  return (
    <Modal
      title={`${!data.id ? "Add" : "Edit"} Industry`}
      open={open}
      onCancel={() => setOpen(false)}
      footer={[
        <Button key="cancel" onClick={() => setOpen(false)}>Cancel</Button>,
        <Button key="save" type="primary" loading={ajxRequesting} onClick={save}>Save</Button>,
      ]}
      maskClosable={false}
      destroyOnClose
      width={1000}
    >
      <Spin spinning={ajxRequesting}>
        <Form layout="vertical" onSubmitCapture={save}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="Industry Title" required>
                <Input
                  value={data.title || ""}
                  onChange={(e) => handleChange({ title: e.target.value })}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Slug" required>
                <Input
                  value={data.slug || ""}
                  onChange={(e) => setData({ ...data, slug: e.target.value })}
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item label="Industry ID" required>
                <Input
                  value={data.industryId || ""}
                  onChange={(e) => handleChange({ industryId: e.target.value })}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Subtitle">
                <Input
                  value={data.subtitle || ""}
                  onChange={(e) => handleChange({ subtitle: e.target.value })}
                />
              </Form.Item>
            </Col>

            {/* Description Block */}
            <Col span={8}>
              <Form.Item label="Overview Title">
                <Input
                  value={data.descriptionBlock?.title || ""}
                  onChange={(e) =>
                    handleChange({ "descriptionBlock.title": e.target.value })
                  }
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="Overview Description">
                <Input
                  value={data.descriptionBlock?.description || ""}
                  onChange={(e) =>
                    handleChange({ "descriptionBlock.description": e.target.value })
                  }
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="Overview Image URL">
                <Input
                  value={data.descriptionBlock?.imageUrl || ""}
                  onChange={(e) =>
                    handleChange({ "descriptionBlock.imageUrl": e.target.value })
                  }
                />
              </Form.Item>
            </Col>

            {/* Key Features Block */}
            <Col span={12}>
              <Form.Item label="Key Features Title">
                <Input
                  value={data.keyFeaturesBlock?.title || ""}
                  onChange={(e) =>
                    handleChange({ "keyFeaturesBlock.title": e.target.value })
                  }
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Key Features Subtitle">
                <Input
                  value={data.keyFeaturesBlock?.subtitle || ""}
                  onChange={(e) =>
                    handleChange({ "keyFeaturesBlock.subtitle": e.target.value })
                  }
                />
              </Form.Item>
            </Col>

            {/* Dynamic Features List */}
            <Col span={24}>
              <Form.Item label="Features">
                {data.keyFeaturesBlock?.features?.map((feature, index) => (
                  <Row gutter={8} key={index} style={{ marginBottom: 8 }}>
                    <Col span={10}>
                      <Input
                        placeholder="Feature Title"
                        value={feature.title}
                        onChange={(e) => updateFeature(index, "title", e.target.value)}
                      />
                    </Col>
                    <Col span={10}>
                      <Input
                        placeholder="Feature Description"
                        value={feature.description}
                        onChange={(e) =>
                          updateFeature(index, "description", e.target.value)
                        }
                      />
                    </Col>
                    <Col span={4}>
                      <Button danger onClick={() => removeFeature(index)}>
                        Remove
                      </Button>
                    </Col>
                  </Row>
                ))}
                <Button onClick={addFeature} type="dashed" block>
                  + Add Feature
                </Button>
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item label="Visible On Pages (comma separated)">
                <Input
                  value={data.visibleOnPages || ""}
                  onChange={(e) => handleChange({ visibleOnPages: e.target.value })}
                />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item label="Active Status">
                <Select
                  value={data.isActive}
                  onChange={(e) => handleChange({ isActive: e })}
                >
                  <Select.Option value={true}>Active</Select.Option>
                  <Select.Option value={false}>Inactive</Select.Option>
                </Select>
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


