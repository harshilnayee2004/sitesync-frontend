export const formatMoney = (value) => {
    const amount = Number(value) || 0;
    return `Rs ${amount.toLocaleString('en-IN')}`;
};

export const formatDate = (value, fallback = 'N/A') => {
    if (!value) return fallback;
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return fallback;
    return date.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });
};

export const getErrorMessage = (err, fallback = 'Something went wrong') => {
    return err?.response?.data?.message || err?.message || fallback;
};
