import React, { useEffect, useState } from 'react';
import './Dashboard.css';
import FetchFunc, { FetchFuncFile, FetchFuncImg } from '../components/API';
import { useNavigate } from 'react-router-dom';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';

const Dashboard = () => {
    const [data, setData] = useState([]);
    const [urls, setUrls] = useState([]);
    const [selectedRows, setSelectedRows] = useState([]);
    const [showAddUrlForm, setShowAddUrlForm] = useState(false);
    const [showUpdateUrlForm, setShowUpdateUrlForm] = useState(false);
    const [newUrl, setNewUrl] = useState('');
    const [newUrlName, setNewUrlName] = useState('');
    const [updateUrlId, setUpdateUrlId] = useState(null);
    const [updatedUrl, setUpdatedUrl] = useState('');
    const [updatedUrlName, setUpdatedUrlName] = useState('');
    const [loading, setLoading] = useState(false);
    
    const navigate = useNavigate();

    const handleImport = async (event) => {
        const file = event.target.files[0];
        if (!file) {
            console.error('No file selected');
            return;
        }
        
        const formData = new FormData();
        formData.append('file', file);
        
        try {
            setLoading(true);
            const response = await FetchFuncFile('/csv/upload', 'POST', formData)
            
            if (response.ok) {
                // const fileReader = new FileReader();
                // fileReader.onload = (e) => {
                //     const importedData = JSON.parse(e.target.result);
                //     setData(importedData);
                // };
                const responseData = await response.json(); // Parse the JSON response
                const newReponse = responseData.reponse || [];
                console.log('File uploaded successfully:', responseData);
                setData(newReponse);
                // setData((prevData) => [...prevData, ...newReponse]);
                setLoading(false);
            } else if (response.status === 403 || response.status === 401){
                alert('Session expired. You will be redirected to the login page.');
                navigate('/');
            } else {
                const error = await response.json();
                console.error('File upload failed:', error.message);
                setLoading(false);
            }
        } catch (error) {
            console.error('Error during file upload:', error);
            setLoading(false);
        }
    
        // fileReader.readAsText(event.target.files[0]);
    };

    const handleExport = async () => {
        // const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
        // const link = document.createElement('a');
        // link.href = URL.createObjectURL(blob);
        // link.download = 'data.json';
        // link.click();
        try {
            const response = await FetchFuncFile('/csv/export', 'GET'); // Fetch the exported data from the backend
    
            if (response.ok) {
                const blob = await response.blob(); // Convert the response to a Blob
                const link = document.createElement('a');
                link.href = URL.createObjectURL(blob);
                link.download = 'data.csv'; // Set the file name and extension
                link.click();
    
                console.log('File exported successfully');
            } else if (response.status === 403 || response.status === 401){
                alert('Session expired. You will be redirected to the login page.');
                navigate('/');
            } else {
                const errorText = await response.text();
                console.error('Export failed:', errorText);
            }
        } catch (error) {
            console.error('Error during export:', error);
        }    
        
    };

    const handleAddUrl = async () => {
        setShowAddUrlForm(true);
    };
    
    useEffect(() => {
        const getInfo = async () => {
            setLoading(true);
            try {
                const response = await FetchFunc('/monitor/', 'GET', null);
                console.log(response)
                if (response.ok) {
                    const responseData = await response.json();
                    if (responseData.reponse) {
                        setData(responseData.reponse);
                    } else {
                        console.error('Unexpected response format:', responseData);
                    }
                } else if (response.status === 403 || response.status === 401){
                    alert('Session expired. You will be redirected to the login page.');
                    navigate('/');
                } else {
                    const error = await response.json();
                    console.log(error.message);
                }
                setLoading(false);
            } catch (error) {
                console.log('Error:', error);
                alert(`An error occurred ${error}. You will be redirected to the login page.`);
                navigate('/');
            }
        }
        
        getInfo();
    }, [])

    const handleAddUrlSubmit = async () => {
        const newRow = {
            urlId: null,
            urlName: newUrlName,
            url: newUrl,
            changed: false,
            changedDateTime: '',
            hash_value: 'N/A',
            last_checked: '',
            img_name: newUrlName,
        };
        
        if (data.some((row) => row.url === newUrl)) {
            console.error('Error: URL already exists');
            alert('Error: The URL you are trying to add already exists.');
            return;
        }
        
        try {
            const body = {
                urlId: null,
                url: newUrl,
                urlName: newUrlName,
            };
            const response = await FetchFunc('/url/addUrls', 'POST', JSON.stringify(body));
            console.log(response)
            if (response.ok) {
                setData((prevData) => [...prevData, newRow]);
            } else if (response.status === 403 || response.status === 401){
                alert('Session expired. You will be redirected to the login page.');
                navigate('/');
            } else {
                const error = await response.json();
                console.log(error.message);
            }
            setLoading(false);
        } catch (error) {
            console.log('Error:', error);
            // navigate('/');
        }
        
        setData([...data, newRow]);
        setNewUrl('');
        setNewUrlName('');
        setShowAddUrlForm(false);
    };

    const handleUpdateUrl = async (url_id) => {
        const rowToUpdate = data.find((row) => row.urlId === url_id);
        setUpdateUrlId(url_id);
        setUpdatedUrl(rowToUpdate.url);
        setUpdatedUrlName(rowToUpdate.urlName);
        setShowUpdateUrlForm(true);
        // if (rowToUpdate) {
        //     try {
        //         const body = {
        //             urlId: updateUrlId,
        //             url: updatedUrl,
        //             urlName: updatedUrlName,
        //         };
        //         const response = await FetchFunc('/url/updateUrl', 'PUT', JSON.stringify(body));
        //         console.log(response)
        //         if (response.ok) {
        //             setData((prevData) =>
        //                 prevData.map((item) =>
        //                     item.urlId === body.urlId
        //                         ? { ...item, url: body.url, urlName: body.urlName }
        //                         : item
        //                 )
        //             );
        //         } else if (response.status === 401 || response === 403){
        //             navigate('/');
        //         } else {
        //             const error = await response.json();
        //             console.log(error.message);
        //         }
        //         setLoading(false);
        //     } catch (error) {
        //         console.log('Error:', error);
        //         navigate('/');
        //     }
        // }
    };

    const handleUpdateUrlSubmit = async () => {
        try {
            const body = {
                urlId: updateUrlId,
                url: updatedUrl,
                urlName: updatedUrlName,
            };
            const response = await FetchFunc('/url/updateUrl', 'PUT', JSON.stringify(body));
            console.log(response)
            if (response.ok) {
                setData((prevData) =>
                    prevData.map((item) =>
                        item.urlId === body.urlId
                            ? { ...item, url: body.url, urlName: body.urlName }
                            : item
                    )
                );
                
                // setData((prevData) =>
                //     prevData.map((row) =>
                //         row.urlId === updateUrlId
                //             ? { ...row, url: updatedUrl, url_name: updatedUrlName }
                //             : row
                //     )
                // );
            } else if (response.status === 403 || response.status === 401){
                alert('Session expired. You will be redirected to the login page.');
                navigate('/');
            } else {
                const error = await response.json();
                console.log(error.message);
            }
            setLoading(false);
        } catch (error) {
            console.log('Error:', error);
            navigate('/');
        }
        
        setUpdateUrlId(null);
        setUpdatedUrl('');
        setUpdatedUrlName('');
        setShowUpdateUrlForm(false);
    };

    const handleDeleteSelected = async () => {
        try {
            // Make the delete request
            console.log(selectedRows)
            const response = await FetchFunc(`/url/deleteUrl`, 'DELETE', JSON.stringify(selectedRows));
            
            if (response.ok) {
                // Remove the deleted item from the `data` array
                // setData((prevData) => prevData.filter((item) => item.urlId !== urlId));
                // const updatedData = data.filter((row) => !selectedRows.includes(row.urlId));
                // setData(updatedData);
                setData((prevData) =>
                    prevData.filter((item) => !selectedRows.includes(item.urlId))
                );
                setSelectedRows([]);
            } else if (response.status === 403 || response.status === 401){
                alert('Session expired. You will be redirected to the login page.');
                navigate('/');
            } else {
                const error = await response.json();
                console.error(`Error deleting urlId ${urlId}:`, error.message);
            }
        } catch (error) {
            console.error(`Error deleting urlId ${urlId}:`, error);
            // navigate('/'); // Handle critical errors by navigating away if needed
        }
    };
    
    const handleMarkSelectedRead = async () => {
    
        try {
            const response = await FetchFunc('/url/markReaded', 'PUT', JSON.stringify(selectedRows));
            
            if (response.ok) {
                setData((prevData) => prevData.map((item) => selectedRows.includes(item.urlId) ? { ...item, changed : false } : item));
                setSelectedRows([])
            } else if (response.status === 403 || response.status === 401){
                alert('Session expired. You will be redirected to the login page.');
                navigate('/');
            } else {
                const error = await response.json();
                console.error(`Error marking urlId ${urlId}:`, error.message);
            }
            
        } catch (error) {
            console.error(`Error marking urlId ${urlId}:`, error);
        }
    }

    const handleRowSelect = (url_id) => {
        setSelectedRows((prevSelectedRows) =>
            prevSelectedRows.includes(url_id)
                ? prevSelectedRows.filter((id) => id !== url_id)
                : [...prevSelectedRows, url_id]
        );
    };

    const handleSignOut = async () => {
        // alert('Signing out...');
        const username = localStorage.getItem('username'); 
        const body = {
            username: username,
        };
        
        try {
            const response = await FetchFunc(
                '/logout/',
                'POST',
                JSON.stringify(body)
            );
            if (!response.ok) {
                const error = await response.json();
                console.log(error.message || 'loggout failed');
            } else {
                // window.location.href = '/';
                navigate('/');
            }
        } catch (error) {
            console.log(error);
            // window.location.href = '/';
            navigate('/');
        }
    };
    
    const handleMonitor = async () => {
        setLoading(true);
        try {
            const response = await FetchFunc('/monitor/fresh', 'GET', null);
            console.log(response)
            if (response.ok) {
                const responseData = await response.json();
                if (responseData.reponse) {
                    setData(responseData.reponse);
                } else {
                    console.error('Unexpected response format:', responseData);
                }
            } else if (response.status === 403 || response.status === 401){
                alert('Session expired. You will be redirected to the login page.');
                navigate('/');
            } else {
                const error = await response.json();
                console.log(error.message);
            }
            setLoading(false);
        } catch (error) {
            console.log('Error:', error);
            navigate('/');
        }
    };
    
    const handleViewFile = async (fileName) => {
        try {
            // Fetch the file as a stream
            const response = await FetchFuncImg(`/monitor/view?fileName=${encodeURIComponent(fileName)}`, 'GET', null);
            // const response = await fetch(`/monitor/view?fileName=${encodeURIComponent(fileName)}`, {
            //     method: 'GET',
            // });
            if (!response.ok) {
                console.log('Failed to download file');
            } else if (response.status === 403 || response.status === 401){
                alert('Session expired. You will be redirected to the login page.');
                navigate('/');
            }
    
            // Create a blob from the response
            const url = await response.text();
    
            // Create a URL for the blob and open it in a new tab
            // const blobUrl = window.URL.createObjectURL(blob);
            window.open(url, '_blank');
    
            // Optionally, revoke the URL to release memory
            // setTimeout(() => window.URL.revokeObjectURL(blobUrl), 5000);
        } catch (error) {
            console.error('Error downloading file:', error);
        }
    };

    return (
        <div className='container'>
        <div className="dashboard-container centered">
            <header className="dashboard-header">
                <h1>Dashboard</h1>
                <div className="dashboard-actions">
                    <button className="btn btn-primary" onClick={handleExport}>Export</button>
                    <input
                        type="file"
                        accept=".csv"
                        onChange={handleImport}
                        style={{ display: 'none' }}
                        id="importFileInput"
                    />
                    <label htmlFor="importFileInput" className="btn btn-secondary">Import</label>
                    <button className="btn btn-success" onClick={handleAddUrl}>Add URL</button>
                    <button className="btn btn-warning" onClick={handleDeleteSelected} disabled={selectedRows.length === 0}>Delete Selected</button>
                    <button className="btn btn-danger" onClick={handleSignOut}>Sign Out</button>
                    <button className="btn btn-primary" onClick={handleMarkSelectedRead} disabled={selectedRows.length === 0}>Mark Selected Read</button>
                    <button className="btn btn-success" onClick={handleMonitor}>Refresh</button>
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
            
            {loading && (
                <Box sx={{ display: 'flex', justifyContent: 'center'}}>
                    <CircularProgress />
                </Box>
            )}

            <div className="table-wrapper">
                <table className="dashboard-table">
                    <thead>
                    <tr>
                        <th>Select</th>
                        <th>URL ID</th>
                        <th>URL Name</th>
                        <th>URL</th>
                        <th>Changed</th>
                        <th>Changed Date</th>
                        {/* <th>Hash Value</th> */}
                        <th>Last Checked</th>
                        <th>Image Name</th>
                        <th>Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    {data.map((row) => (
                        <tr key={row.urlId}>
                            <td>
                                <input
                                    type="checkbox"
                                    checked={selectedRows.includes(row.urlId)}
                                    onChange={() => handleRowSelect(row.urlId)}
                                />
                            </td>
                            <td>{row.urlId}</td>
                            <td>{row.urlName}</td>
                            <td><a
                                href={row.url.startsWith('http://') || row.url.startsWith('https://') ? row.url : `http://${row.url}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >{row.url}</a></td>
                            <td>{row.changed ? 'Yes' : 'No'}</td>
                            <td>{row.changedDateTime}</td>
                            {/* <td>{row.hash_value}</td> */}
                            <td>{row.lastChecked}</td>
                            <td>
                                <div className="button-row" >
                                    {row.oldImage &&
                                        <button onClick={() => handleViewFile(`${row.urlId}-old.jpg`)}>
                                            View Old
                                        </button>
                                    }
                                    { row.newImage &&
                                        <button onClick={() => handleViewFile(`${row.urlId}-new.jpg`)}>
                                            View New
                                        </button>
                                    }
                                    { row.diffImage &&
                                        <button onClick={() => handleViewFile(`${row.urlId}-diff.jpg`)}>
                                            View Diff
                                        </button>
                                    }
                                </div>
                            </td>
                            <td>
                                <button className="btn btn-info" onClick={() => handleUpdateUrl(row.urlId)}>Update</button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
        </div>
    );
};

export default Dashboard;
