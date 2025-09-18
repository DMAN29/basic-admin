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
    Tabs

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
import HomepageService from '../../services/Homepage';
import serviceWeb from "../../services/service";
import BlogService from '../../services/Blog';
import CustomerFeedbackService from '../../services/CustomerFeedback';
import FeaturedProjectService from '../../services/FeaturedProject';
import GalleryService from '../../services/Gallery';
import TestimonialService from '../../services/Testimonial';

export default function Homepage() {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selected, setSelected] = useState([]);
    const [qData, setQData] = useState({ page: 1, limit: 20 });
    const [allservice, setAllServices] = useState([]);
    const [allBlogs, setAllBlogs] = useState([]);
    const [allCustomerFeedbacks, setallCustomerFeedbacks] = useState([]);
    const [allFeaturedProjects, setallFeaturedProjects] = useState([]);
    const [allGallery, setallGallery] = useState([]);
    const [allTestimonials, setallTestimonials] = useState([]);

    const addNewModalRef = useRef();

    const columns = [
        {
            title: "Services Heading",
            dataIndex: "servicesHeading",
            width: 200,
        },
        {
            title: "Services Subtitle",
            dataIndex: "servicesSubtitle",
            width: 200,
        },
        {
            title: "Service IDs",
            dataIndex: "serviceIds",
            width: 200,
        },
        {
            title: "Team Heading",
            dataIndex: "teamHeading",
            width: 200,
        },
        {
            title: "Team Subtitle",
            dataIndex: "teamSubtitle",
            width: 200,
        },
        {
            title: "Team IDs",
            dataIndex: "teamIds",
            width: 200,
        },
        {
            title: "Blogs Heading",
            dataIndex: "blogsHeading",
            width: 200,
        },
        {
            title: "Blogs Subtitle",
            dataIndex: "blogsSubtitle",
            width: 200,
        },
        {
            title: "Blog IDs",
            dataIndex: "blogIds",
            width: 200,
        },
        {
            title: "Featured Projects Heading",
            dataIndex: "featuredProjectsHeading",
            width: 200,
        },
        {
            title: "Featured Projects Subtitle",
            dataIndex: "featuredProjectsSubtitle",
            width: 200,
        },
        {
            title: "Featured Project IDs",
            dataIndex: "featuredProjectIds",
            width: 200,
        },
        {
            title: "Customer Feedbacks Heading",
            dataIndex: "customerFeedbacksHeading",
            width: 200,
        },
        {
            title: "Customer Feedbacks Subtitle",
            dataIndex: "customerFeedbacksSubtitle",
            width: 200,
        },
        {
            title: "Customer Feedback IDs",
            dataIndex: "customerFeedbackIds",
            width: 200,
        },
        {
            title: "Gallery Heading",
            dataIndex: "galleryHeading",
            width: 200,
        },
        {
            title: "Gallery Subtitle",
            dataIndex: "gallerySubtitle",
            width: 200,
        },
        {
            title: "Gallery IDs",
            dataIndex: "galleryIds",
            width: 200,
        },
        {
            title: "Testmonials Heading",
            dataIndex: "testimonialVideosHeading",
            width: 200,
        },
        {
            title: "Testimonials Subtitle",
            dataIndex: "testimonialVideosSubtitle",
            width: 200,
        },
        {
            title: "Testmonials IDs",
            dataIndex: "testimonialVideoIds",
            width: 200,
        },
        {
            title: "Created At",
            dataIndex: "createdAt",
            render: (v, row) => <span>{moment(row?.createdAt).format("DD MMM YYYY")}</span>,
            width:200,
        },
        {
            title: "Action",
            dataIndex: "id",
            width: 70,
            render: (v, row) => (
                <space>
                    {/* <Popconfirm
                        title="Are you sure to delete this?"
                        // onConfirm={() => deleteData(row.id)}
                        okText="Yes"
                        cancelText="No"
                    >
                        <Button
                            type="primary"
                            size="small"
                            danger
                            icon={<DeleteOutlined />}
                        />
                    </Popconfirm> */}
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
        HomepageService
            .list()
            .then((res) => {
                const rowData = res?.data;
                if (rowData) {
                    setData([{ ...rowData, key: rowData.id }]);
                } else {
                    setData([]);
                }
            })
            .catch((err) => {
                console.error("Error fetching data:", err);
            })
            .finally(() => setLoading(false));
    };


    // const deleteData = (id) => {
    //     message.success("Deleted (mock)");
    //     setData((prev) => prev.filter((item) => !id.includes(item._id)));
    //     setSelected([]);
    // };

    // const deleteData = (id) => {
    //     HomepageService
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

    useEffect(() => {
        serviceWeb.list()
            .then((res) => {
                setAllServices(
                    res?.map((item) => ({
                        id: item.id,
                        title: item.title,
                    }))
                );
            })
            .catch((err) => {
                console.error("Failed to fetch services:", err);
            });
    }, []);

    useEffect(() => {
        BlogService.list()
            .then((res) => {
                setAllBlogs(
                    res?.map((item) => ({
                        id: item.id,
                        title: item.title,
                    }))
                );
            })
            .catch((err) => {
                console.error("Failed to fetch services:", err);
            });
    }, []);

    useEffect(() => {
        CustomerFeedbackService.list()
            .then((res) => {
                setallCustomerFeedbacks(
                    res?.map((item) => ({
                        id: item.id,
                        title: item.title,
                    }))
                );
            })
            .catch((err) => {
                console.error("Failed to fetch services:", err);
            });
    }, []);

    useEffect(() => {
        FeaturedProjectService.list()
            .then((res) => {
                setallFeaturedProjects(
                    res?.map((item) => ({
                        id: item.id,
                        title: item.title,
                    }))
                );
            })
            .catch((err) => {
                console.error("Failed to fetch services:", err);
            });
    }, []);

     useEffect(() => {
        GalleryService.list()
            .then((res) => {
                setallGallery(
                    res?.map((item) => ({
                        id: item.id,
                        title: item.title,
                    }))
                );
            })
            .catch((err) => {
                console.error("Failed to fetch services:", err);
            });
    }, []);

     useEffect(() => {
        TestimonialService.list()
            .then((res) => {
                setallTestimonials(
                    res?.map((item) => ({
                        id: item.id,
                        title: item.title,
                    }))
                );
            })
            .catch((err) => {
                console.error("Failed to fetch services:", err);
            });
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
                    Homepage
                </Space>
            }
            extra={
                <Row justify="end" gutter={12}>
                    <Col>
                        {selected.length ? (
                            <Popconfirm
                                title="Are you sure to delete these selected items?"
                                // onConfirm={() => deleteData(selected)}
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
                    {/* <Col>
                        <Button
                            type="primary"
                            icon={<PlusOutlined />}
                            onClick={() => addNewModalRef.current.openForm()}
                        >
                            Add New
                        </Button>
                    </Col> */}
                </Row>
            }
        >

            <Table
            className="custom-scrollbar-table"
                {...tableProps}
                pagination={{ position: ["none"], pageSize: qData.limit }}
                columns={columns}
                dataSource={data.length ? data : []}
                scroll={{ y: "calc(100vh - 340px)", x: "max-content" }}
                rowSelection={{
                    selectedRowKeys: selected,
                    onChange: setSelected,
                }}
            />
            <AddHomepageForm ref={addNewModalRef} {...{ list, allservice, allBlogs, allCustomerFeedbacks, allFeaturedProjects, allGallery, allTestimonials }} />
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

const AddHomepageForm = forwardRef(({ list, allservice, allBlogs, allCustomerFeedbacks, allFeaturedProjects, allGallery, allTestimonials }, ref) => {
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
            setData(dt || {});
        },
    }));

    const save = () => {
        setAjxRequesting(true);
        HomepageService.save(data)
            .then((res) => {
                message.success(res.message || "Homepage updated successfully");
                setOpen(false);
                list();
            })
            .catch((err) => message.error(err.message || "Failed to update homepage"))
            .finally(() => setAjxRequesting(false));
    };

    return (
        <Modal
            title="Edit Homepage"
            open={open}
            onCancel={() => setOpen(false)}
            footer={[
                <Button key="cancel" onClick={() => setOpen(false)}>Cancel</Button>,
                <Button key="save" type="primary" loading={ajxRequesting} onClick={save}>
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
                        {/* Services */}
                        <Col span={24}><h3>Services Section</h3></Col>
                        <Col span={12}>
                            <Form.Item label="Show Services">
                                <Select value={data.showServices} onChange={(val) => handleChange({ showServices: val })}>
                                    <Select.Option value={true}>Yes</Select.Option>
                                    <Select.Option value={false}>No</Select.Option>
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item label="Service IDs">
                                <Select
                                    mode="multiple"
                                    placeholder="Select services"
                                    value={
                                        data.serviceIds
                                            ? data.serviceIds.split(",").map((id) => id.trim())
                                            : []
                                    }
                                    onChange={(value) =>
                                        handleChange({ serviceIds: value.join(",") })
                                    }
                                    allowClear
                                >
                                    {allservice.map((service) => (
                                        <Select.Option key={service.id} value={String(service.id)}>
                                            {service.title}
                                        </Select.Option>
                                    ))}
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item label="Services Heading">
                                <Input value={data.servicesHeading || ""} onChange={(e) => handleChange({ servicesHeading: e.target.value })} />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item label="Services Subtitle">
                                <Input value={data.servicesSubtitle || ""} onChange={(e) => handleChange({ servicesSubtitle: e.target.value })} />
                            </Form.Item>
                        </Col>

                        {/* Team */}
                        <Col span={24}><h3>Team Section</h3></Col>
                        <Col span={12}>
                            <Form.Item label="Show Team">
                                <Select value={data.showTeam} onChange={(val) => handleChange({ showTeam: val })}>
                                    <Select.Option value={true}>Yes</Select.Option>
                                    <Select.Option value={false}>No</Select.Option>
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item label="Team IDs (comma separated)">
                                <Input value={data.teamIds || ""} onChange={(e) => handleChange({ teamIds: e.target.value })} />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item label="Team Heading">
                                <Input value={data.teamHeading || ""} onChange={(e) => handleChange({ teamHeading: e.target.value })} />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item label="Team Subtitle">
                                <Input value={data.teamSubtitle || ""} onChange={(e) => handleChange({ teamSubtitle: e.target.value })} />
                            </Form.Item>
                        </Col>

                        {/* Blogs */}
                        <Col span={24}><h3>Blogs Section</h3></Col>
                        <Col span={12}>
                            <Form.Item label="Show Blogs">
                                <Select value={data.showBlogs} onChange={(val) => handleChange({ showBlogs: val })}>
                                    <Select.Option value={true}>Yes</Select.Option>
                                    <Select.Option value={false}>No</Select.Option>
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item label="Blog IDs (comma separated)">
                                <Select
                                    mode="multiple"
                                    placeholder="Select Blogs"
                                    value={
                                        data.blogIds
                                            ? data.blogIds.split(",").map((id) => id.trim())
                                            : []
                                    }
                                    onChange={(value) =>
                                        handleChange({ blogIds: value.join(",") })
                                    }
                                    allowClear
                                >
                                    {allBlogs.map((blog) => (
                                        <Select.Option key={blog.id} value={String(blog.id)}>
                                            {blog.title}
                                        </Select.Option>
                                    ))}
                                </Select>
                                {/* <Input value={data.blogIds || ""} onChange={(e) => handleChange({ blogIds: e.target.value })} /> */}
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item label="Blogs Heading">
                                <Input value={data.blogsHeading || ""} onChange={(e) => handleChange({ blogsHeading: e.target.value })} />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item label="Blogs Subtitle">
                                <Input value={data.blogsSubtitle || ""} onChange={(e) => handleChange({ blogsSubtitle: e.target.value })} />
                            </Form.Item>
                        </Col>
                        {/* Customer Feedbacks */}
                        <Col span={24}><h3>Customer Feedbacks</h3></Col>
                        <Col span={12}>
                            <Form.Item label="Show Customer Feedbacks">
                                <Select value={data.showCustomerFeedbacks} onChange={(val) => handleChange({ showCustomerFeedbacks: val })}>
                                    <Select.Option value={true}>Yes</Select.Option>
                                    <Select.Option value={false}>No</Select.Option>
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item label="Customer Feedback IDs (comma separated)">
                                <Select
                                    mode="multiple"
                                    placeholder="Select Customer Feedback"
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
                                    {allCustomerFeedbacks.map((customerFeedback) => (
                                        <Select.Option key={customerFeedback.id} value={String(customerFeedback.id)}>
                                            {customerFeedback.title}
                                        </Select.Option>
                                    ))}
                                </Select>
                                {/* <Input value={data.customerFeedbackIds || ""} onChange={(e) => handleChange({ customerFeedbackIds: e.target.value })} /> */}
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item label="Customer Feedback Heading">
                                <Input value={data.customerFeedbacksHeading || ""} onChange={(e) => handleChange({ customerFeedbacksHeading: e.target.value })} />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item label="Customer Feedback Subtitle">
                                <Input value={data.customerFeedbacksSubtitle || ""} onChange={(e) => handleChange({ customerFeedbacksSubtitle: e.target.value })} />
                            </Form.Item>
                        </Col>

                        {/* Featured Projects */}
                        <Col span={24}><h3>Featured Projects</h3></Col>
                        <Col span={12}>
                            <Form.Item label="Show Featured Projects">
                                <Select value={data.showFeaturedProjects} onChange={(val) => handleChange({ showFeaturedProjects: val })}>
                                    <Select.Option value={true}>Yes</Select.Option>
                                    <Select.Option value={false}>No</Select.Option>
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item label="Featured Project IDs (comma separated)">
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
                                    {allFeaturedProjects.map((featureProject) => (
                                        <Select.Option key={featureProject.id} value={String(featureProject.id)}>
                                            {featureProject.title}
                                        </Select.Option>
                                    ))}
                                </Select>
                                {/* <Input value={data.featuredProjectIds || ""} onChange={(e) => handleChange({ featuredProjectIds: e.target.value })} /> */}
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item label="Featured Projects Heading">
                                <Input value={data.featuredProjectsHeading || ""} onChange={(e) => handleChange({ featuredProjectsHeading: e.target.value })} />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item label="Featured Projects Subtitle">
                                <Input value={data.featuredProjectsSubtitle || ""} onChange={(e) => handleChange({ featuredProjectsSubtitle: e.target.value })} />
                            </Form.Item>
                        </Col>

                        {/* Gallery */}
                        <Col span={24}><h3>Gallery Section</h3></Col>
                        <Col span={12}>
                            <Form.Item label="Show Gallery">
                                <Select value={data.showGallery} onChange={(val) => handleChange({ showGallery: val })}>
                                    <Select.Option value={true}>Yes</Select.Option>
                                    <Select.Option value={false}>No</Select.Option>
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item label="Gallery IDs (comma separated)">
                                <Select
                                    mode="multiple"
                                    placeholder="Select Gallery Ids"
                                    value={
                                        data.galleryIds
                                            ? data.galleryIds.split(",").map((id) => id.trim())
                                            : []
                                    }
                                    onChange={(value) =>
                                        handleChange({ galleryIds: value.join(",") })
                                    }
                                    allowClear
                                >
                                    {allGallery.map((gallery) => (
                                        <Select.Option key={gallery.id} value={String(gallery.id)}>
                                            {gallery.title}
                                        </Select.Option>
                                    ))}
                                </Select>
                                {/* <Input value={data.galleryIds || ""} onChange={(e) => handleChange({ galleryIds: e.target.value })} /> */}
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item label="Gallery Heading">
                                <Input value={data.galleryHeading || ""} onChange={(e) => handleChange({ galleryHeading: e.target.value })} />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item label="Gallery Subtitle">
                                <Input value={data.gallerySubtitle || ""} onChange={(e) => handleChange({ gallerySubtitle: e.target.value })} />
                            </Form.Item>
                        </Col>

                        {/* Testimonial Videos */}
                        <Col span={24}><h3>Testimonial Videos</h3></Col>
                        <Col span={12}>
                            <Form.Item label="Show Testimonial Videos">
                                <Select value={data.showTestimonialVideos} onChange={(val) => handleChange({ showTestimonialVideos: val })}>
                                    <Select.Option value={true}>Yes</Select.Option>
                                    <Select.Option value={false}>No</Select.Option>
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item label="Testimonial Video IDs (comma separated)">
                                <Select
                                    mode="multiple"
                                    placeholder="Select Testimonials Ids"
                                    value={
                                        data.testimonialVideoIds
                                            ? data.testimonialVideoIds.split(",").map((id) => id.trim())
                                            : []
                                    }
                                    onChange={(value) =>
                                        handleChange({ testimonialVideoIds: value.join(",") })
                                    }
                                    allowClear
                                >
                                    {allTestimonials.map((testimonials) => (
                                        <Select.Option key={testimonials.id} value={String(testimonials.id)}>
                                            {testimonials.title}
                                        </Select.Option>
                                    ))}
                                </Select>
                                {/* <Input value={data.testimonialVideoIds || ""} onChange={(e) => handleChange({ testimonialVideoIds: e.target.value })} /> */}
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item label="Testimonial Videos Heading">
                                <Input value={data.testimonialVideosHeading || ""} onChange={(e) => handleChange({ testimonialVideosHeading: e.target.value })} />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item label="Testimonial Videos Subtitle">
                                <Input value={data.testimonialVideosSubtitle || ""} onChange={(e) => handleChange({ testimonialVideosSubtitle: e.target.value })} />
                            </Form.Item>
                        </Col>
                    </Row>
                </Form>
            </Spin>
        </Modal>
    );
});




