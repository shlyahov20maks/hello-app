import { useForm } from '@inertiajs/react';

export default function Products({ products }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        description: '',
        price: '',
    });

    function handleSubmit(e) {
        e.preventDefault();
        post('/products', { onSuccess: () => reset() });
    }

    return (
        <div style={{ maxWidth: '800px', margin: '40px auto', fontFamily: 'Arial, sans-serif', padding: '0 20px' }}>
            <h1 style={{ fontSize: '28px', marginBottom: '30px', borderBottom: '2px solid #333', paddingBottom: '10px' }}>
                Товари
            </h1>

            <div style={{ background: '#f9f9f9', border: '1px solid #ddd', borderRadius: '8px', padding: '24px', marginBottom: '40px' }}>
                <h2 style={{ fontSize: '18px', marginBottom: '16px', marginTop: 0 }}>Додати товар</h2>
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '14px' }}>
                        <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold', fontSize: '14px' }}>Назва</label>
                        <input
                            placeholder="Введіть назву товару"
                            value={data.name}
                            onChange={e => setData('name', e.target.value)}
                            style={{ width: '100%', padding: '8px 12px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '14px', boxSizing: 'border-box' }}
                        />
                        {errors.name && <div style={{ color: '#c0392b', fontSize: '13px', marginTop: '4px' }}>{errors.name}</div>}
                    </div>

                    <div style={{ marginBottom: '14px' }}>
                        <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold', fontSize: '14px' }}>Опис</label>
                        <textarea
                            placeholder="Введіть опис товару"
                            value={data.description}
                            onChange={e => setData('description', e.target.value)}
                            rows={3}
                            style={{ width: '100%', padding: '8px 12px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '14px', boxSizing: 'border-box', resize: 'vertical' }}
                        />
                        {errors.description && <div style={{ color: '#c0392b', fontSize: '13px', marginTop: '4px' }}>{errors.description}</div>}
                    </div>

                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold', fontSize: '14px' }}>Ціна (грн)</label>
                        <input
                            placeholder="0.00"
                            type="number"
                            value={data.price}
                            onChange={e => setData('price', e.target.value)}
                            style={{ width: '200px', padding: '8px 12px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '14px' }}
                        />
                        {errors.price && <div style={{ color: '#c0392b', fontSize: '13px', marginTop: '4px' }}>{errors.price}</div>}
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        style={{ background: '#2d3748', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '4px', fontSize: '14px', cursor: 'pointer' }}
                    >
                        {processing ? 'Збереження...' : 'Додати товар'}
                    </button>
                </form>
            </div>

            <h2 style={{ fontSize: '18px', marginBottom: '16px' }}>Список товарів</h2>
            {products.length === 0 ? (
                <p style={{ color: '#888' }}>Товарів ще немає.</p>
            ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
                    <thead>
                        <tr style={{ background: '#2d3748', color: '#fff' }}>
                            <th style={{ padding: '10px 14px', textAlign: 'left', width: '50px' }}>ID</th>
                            <th style={{ padding: '10px 14px', textAlign: 'left' }}>Назва</th>
                            <th style={{ padding: '10px 14px', textAlign: 'left' }}>Опис</th>
                            <th style={{ padding: '10px 14px', textAlign: 'right', width: '100px' }}>Ціна</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product, i) => (
                            <tr key={product.id} style={{ background: i % 2 === 0 ? '#fff' : '#f7f7f7', borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '10px 14px' }}>{product.id}</td>
                                <td style={{ padding: '10px 14px', fontWeight: 'bold' }}>{product.name}</td>
                                <td style={{ padding: '10px 14px', color: '#555' }}>{product.description}</td>
                                <td style={{ padding: '10px 14px', textAlign: 'right' }}>{product.price} грн</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}