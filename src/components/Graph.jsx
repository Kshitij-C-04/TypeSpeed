import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer
} from "recharts";

const Graph = ({ history }) => {

    if (!history || history.length === 0) return null;

    const data = history.map((wpm, index) => ({
        test: index + 1,
        wpm: wpm
    }));

    return (
        <div style={{ width: "100%", height: 300, marginTop: "40px" }}>
            <ResponsiveContainer>
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="test" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="wpm" stroke="#7aa2f7" strokeWidth={3} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default Graph;
