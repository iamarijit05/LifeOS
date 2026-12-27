function StatCard({ title, value, subtitle, icon: Icon}) {
    return (
        <div className="stat-card">
            <div className="stat-card-header">
                <p>{title}</p>
                <Icon size={21}/>
            </div>

            <h2>{value}</h2>
            <span>{subtitle} </span>
        </div>
    )
}

export default StatCard;