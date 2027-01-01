function PageHeader({ title, children, actions }) {
  return (
    <header className="bg-yellow">
      <div className="shell pb-16 pt-36 md:pb-24 md:pt-48">
        <h1 className="rise max-w-4xl text-hero font-extrabold">{title}</h1>
        {children && (
          <div className="rise mt-7 max-w-2xl text-lg leading-relaxed md:text-xl" style={{ "--i": 1 }}>
            {children}
          </div>
        )}
        {actions && (
          <div className="rise mt-10 flex flex-wrap gap-4" style={{ "--i": 2 }}>
            {actions}
          </div>
        )}
      </div>
    </header>
  );
}

export default PageHeader;
