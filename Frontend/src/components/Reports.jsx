
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Card } from "react-bootstrap";
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    Tooltip,
    Legend
} from "recharts";

const Reports = () => {
    const [salesReport, setSalesReport] = useState({});
    const [trendData] = useState([]);

    useEffect(() => {
        axios.get("https://sds-bakery.onrender.com/api/reports/sales")
            .then(res => setSalesReport(res.data));
    }, []);

    const pieData = [
        { name: "Aliquet", value: 97.3 },
        { name: "Quis curabitur", value: 2.7 },
    ];

    const COLORS = ["#10B981", "#F87171"];

    const cardStyle = {
        borderRadius: "16px",
        color: "#fff",
        padding: "20px",
        textAlign: "center",
        boxShadow: "0 8px 16px rgba(0,0,0,0.05)",
    };

    return (
        <Container className="mt-5 mb-5">
            <h2 className="text-center mb-5 fw-bold" style={{ color: "#F97316" }}>
                📊 Business Reports Dashboard
            </h2>

            <Row className="mb-4">
                <Col md={3}>
                    <Card style={{ ...cardStyle, backgroundColor: "#3B82F6" }}>
                        <h6>Total Sessions</h6>
                        <h2>{salesReport.totalSessions || 3061}</h2>
                    </Card>
                </Col>

                <Col md={3}>
                    <Card style={{ ...cardStyle, backgroundColor: "#F59E0B" }}>
                        <h6>Pages / Visit</h6>
                        <h2>{salesReport.pagesPerVisit || 1.31}</h2>
                    </Card>
                </Col>

                <Col md={3}>
                    <Card style={{ ...cardStyle, backgroundColor: "#6366F1" }}>
                        <h6>Unique Visitors</h6>
                        <h2>{salesReport.uniqueVisitors || 2328}</h2>
                    </Card>
                </Col>

                <Col md={3}>
                    <Card style={{ ...cardStyle, backgroundColor: "#10B981" }}>
                        <h6>Conversion Rate</h6>
                        <h2>97.3%</h2>
                    </Card>
                </Col>
            </Row>

            <Card className="p-4 mb-5 border-0" style={{ borderRadius: "16px", backgroundColor: "#F0F9FF" }}>
                <h4 className="mb-4 text-primary">📈 Sessions Trend by Medium</h4>

                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={trendData}>
                        <XAxis dataKey="month" />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="Augue ipsum" stackId="a" fill="#22C55E" />
                        <Bar dataKey="Erat curabitur" stackId="a" fill="#EF4444" />
                        <Bar dataKey="Eu elit" stackId="a" fill="#8B5CF6" />
                        <Bar dataKey="Non dictum" stackId="a" fill="#F59E0B" />
                        <Bar dataKey="Pellentesque sit" stackId="a" fill="#3B82F6" />
                    </BarChart>
                </ResponsiveContainer>
            </Card>

            <Card className="p-4 mb-5 border-0" style={{ borderRadius: "16px", backgroundColor: "#FFF7ED" }}>
                <h4 className="mb-3 text-danger">🧑‍🤝‍🧑 New vs Returning Users</h4>

                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie
                            data={pieData}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            outerRadius={100}
                            label
                        >
                            {pieData.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={COLORS[index % COLORS.length]}
                                />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
            </Card>
        </Container>
    );
};

export default Reports;
