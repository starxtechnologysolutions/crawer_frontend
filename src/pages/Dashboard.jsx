import React, { useState } from 'react';
import './Dashboard.css';

const Dashboard = () => {
    const [data, setData] = useState([]);
    const [selectedRows, setSelectedRows] = useState([]);
    const [showAddUrlForm, setShowAddUrlForm] = useState(false);
    const [showUpdateUrlForm, setShowUpdateUrlForm] = useState(false);
    const [newUrl, setNewUrl] = useState('');
    const [newUrlName, setNewUrlName] = useState('');
    const [updateUrlId, setUpdateUrlId] = useState(null);
    const [updatedUrl, setUpdatedUrl] = useState('');
    const [updatedUrlName, setUpdatedUrlName] = useState('');

    const handleImport = (event) => {
        const fileReader = new FileReader();
        fileReader.onload = (e) => {
            const importedData = JSON.parse(e.target.result);
            setData(importedData);
        };
        fileReader.readAsText(event.target.files[0]);
    };

    const handleExport = () => {
        const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'data.json';
        link.click();
    };

    const handleAddUrl = () => {
        setShowAddUrlForm(true);
    };

    const handleAddUrlSubmit = () => {
        const newRow = {
            url_id: data.length + 1,
            url_name: newUrlName,
            url: newUrl,
            changed_boolean: false,
            changed_date: '',
            hash_value: 'N/A',
            last_checked: '',
            img_name: newUrlName,
        };
        setData([...data, newRow]);
        setNewUrl('');
        setNewUrlName('');
        setShowAddUrlForm(false);
    };

    const handleUpdateUrl = (url_id) => {
        const rowToUpdate = data.find((row) => row.url_id === url_id);
        if (rowToUpdate) {
            setUpdateUrlId(url_id);
            setUpdatedUrl(rowToUpdate.url);
            setUpdatedUrlName(rowToUpdate.url_name);
            setShowUpdateUrlForm(true);
        }
    };

    const handleUpdateUrlSubmit = () => {
        setData((prevData) =>
            prevData.map((row) =>
                row.url_id === updateUrlId
                    ? { ...row, url: updatedUrl, url_name: updatedUrlName }
                    : row
            )
        );
        setUpdateUrlId(null);
        setUpdatedUrl('');
        setUpdatedUrlName('');
        setShowUpdateUrlForm(false);
    };

    const handleDeleteSelected = () => {
        const updatedData = data.filter((row) => !selectedRows.includes(row.url_id));
        setData(updatedData);
        setSelectedRows([]);
    };

    const handleRowSelect = (url_id) => {
        setSelectedRows((prevSelectedRows) =>
            prevSelectedRows.includes(url_id)
                ? prevSelectedRows.filter((id) => id !== url_id)
                : [...prevSelectedRows, url_id]
        );
    };

    const handleSignOut = () => {
        alert('Signing out...');
    };

    return (
        <div className="dashboard-container centered">
            <header className="dashboard-header">
                <h1>Dashboard</h1>
                <div className="dashboard-actions">
                    <button className="btn btn-primary" onClick={handleExport}>Export</button>
                    <input
                        type="file"
                        accept=".json"
                        onChange={handleImport}
                        style={{ display: 'none' }}
                        id="importFileInput"
                    />
                    <label htmlFor="importFileInput" className="btn btn-secondary">Import</label>
                    <button className="btn btn-success" onClick={handleAddUrl}>Add URL</button>
                    <button className="btn btn-warning" onClick={handleDeleteSelected} disabled={selectedRows.length === 0}>Delete Selected</button>
                    <button className="btn btn-danger" onClick={handleSignOut}>Sign Out</button>
                </div>
            </header>
            {showAddUrlForm && (
                <div className="add-url-form">
                    <h2>Add New URL</h2>
                    <div>
                        <label htmlFor="newUrlName">URL Name:</label>
                        <input
                            type="text"
                            id="newUrlName"
                            value={newUrlName}
                            onChange={(e) => setNewUrlName(e.target.value)}
                        />
                    </div>
                    <div>
                        <label htmlFor="newUrl">URL:</label>
                        <input
                            type="text"
                            id="newUrl"
                            value={newUrl}
                            onChange={(e) => setNewUrl(e.target.value)}
                        />
                    </div>
                    <button className="btn btn-success" onClick={handleAddUrlSubmit}>Submit</button>
                    <button className="btn btn-secondary" onClick={() => setShowAddUrlForm(false)}>Cancel</button>
                </div>
            )}
            {showUpdateUrlForm && (
                <div className="update-url-form">
                    <h2>Update URL</h2>
                    <div>
                        <label htmlFor="updatedUrlName">URL Name:</label>
                        <input
                            type="text"
                            id="updatedUrlName"
                            value={updatedUrlName}
                            onChange={(e) => setUpdatedUrlName(e.target.value)}
                        />
                    </div>
                    <div>
                        <label htmlFor="updatedUrl">URL:</label>
                        <input
                            type="text"
                            id="updatedUrl"
                            value={updatedUrl}
                            onChange={(e) => setUpdatedUrl(e.target.value)}
                        />
                    </div>
                    <button className="btn btn-success" onClick={handleUpdateUrlSubmit}>Submit</button>
                    <button className="btn btn-secondary" onClick={() => setShowUpdateUrlForm(false)}>Cancel</button>
                </div>
            )}
            <table className="dashboard-table">
                <thead>
                <tr>
                    <th>Select</th>
                    <th>URL ID</th>
                    <th>URL Name</th>
                    <th>URL</th>
                    <th>Changed</th>
                    <th>Changed Date</th>
                    <th>Hash Value</th>
                    <th>Last Checked</th>
                    <th>Image Name</th>
                    <th>Actions</th>
                </tr>
                </thead>
                <tbody>
                {data.map((row) => (
                    <tr key={row.url_id}>
                        <td>
                            <input
                                type="checkbox"
                                checked={selectedRows.includes(row.url_id)}
                                onChange={() => handleRowSelect(row.url_id)}
                            />
                        </td>
                        <td>{row.url_id}</td>
                        <td>{row.url_name}</td>
                        <td><a
                            href={row.url.startsWith('http://') || row.url.startsWith('https://') ? row.url : `http://${row.url}`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >{row.url}</a></td>
                        <td>{row.changed_boolean ? 'Yes' : 'No'}</td>
                        <td>{row.changed_date}</td>
                        <td>{row.hash_value}</td>
                        <td>{row.last_checked}</td>
                        <td>{row.img_name}</td>
                        <td>
                            <button className="btn btn-info" onClick={() => handleUpdateUrl(row.url_id)}>Update</button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
};

export default Dashboard;
