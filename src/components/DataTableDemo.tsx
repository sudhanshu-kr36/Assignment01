import React, { useState, useEffect } from 'react';
import { DataTable, Column } from './DataTable';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Inactive' | 'Pending';
  joinDate: string;
  lastActive: string;
  projects: number;
}

const generateMockData = (): User[] => [
  {
    id: 1,
    name: 'Rahul Raj',
    email: 'Rahul@company.com',
    role: 'Frontend Developer',
    status: 'Active',
    joinDate: '2023-01-15',
    lastActive: '2024-01-10',
    projects: 12
  },
  {
    id: 2,
    name: 'Ankit Sharma',
    email: 'Ankit@company.com',
    role: 'Backend Developer',
    status: 'Active',
    joinDate: '2022-08-22',
    lastActive: '2024-01-09',
    projects: 8
  },
  {
    id: 3,
    name: 'Shyam Rana',
    email: 'Rana@company.com',
    role: 'Product Manager',
    status: 'Inactive',
    joinDate: '2022-03-10',
    lastActive: '2023-12-20',
    projects: 15
  },
  {
    id: 4,
    name: 'Deepak kumar',
    email: 'deepak@company.com',
    role: 'UI/UX Designer',
    status: 'Active',
    joinDate: '2023-06-01',
    lastActive: '2024-01-08',
    projects: 6
  },
  {
    id: 5,
    name: 'Eve Brown',
    email: 'eve.brown@company.com',
    role: 'DevOps Engineer',
    status: 'Pending',
    joinDate: '2024-01-01',
    lastActive: '2024-01-05',
    projects: 2
  },
  {
    id: 6,
    name: 'Farhan Akhtar',
    email: 'farhan.textile@company.com',
    role: 'Full Stack Developer',
    status: 'Active',
    joinDate: '2021-11-15',
    lastActive: '2024-01-10',
    projects: 20
  },
  {
    id: 7,
    name: 'Lee & cooper',
    email: 'lee.cooper@company.com',
    role: 'Data Analyst',
    status: 'Active',
    joinDate: '2023-04-18',
    lastActive: '2024-01-09',
    projects: 9
  },
  {
    id: 8,
    name: 'Taylor Swift',
    email: 'taylor@company.com',
    role: 'QA Engineer',
    status: 'Inactive',
    joinDate: '2022-12-03',
    lastActive: '2023-11-15',
    projects: 11
  },
  {
    id: 9,
    name: 'ritika singh',
    email: 'ritika@company.com',
    role: 'Security Engineer',
    status: 'Active',
    joinDate: '2023-09-12',
    lastActive: '2024-01-10',
    projects: 4
  },
  {
    id: 10,
    name: 'Jack & Jones',
    email: 'jack.jones@company.com',
    role: 'Mobile Developer',
    status: 'Active',
    joinDate: '2023-02-28',
    lastActive: '2024-01-07',
    projects: 7
  },
  {
    id: 11,
    name: 'karan sharma',
    email: 'karan.app@company.com',
    role: 'Business Analyst',
    status: 'Pending',
    joinDate: '2023-12-15',
    lastActive: '2024-01-03',
    projects: 1
  },
  {
    id: 12,
    name: 'lakhan rajput',
    email: 'rajputana@company.com',
    role: 'Technical Writer',
    status: 'Active',
    joinDate: '2022-07-08',
    lastActive: '2024-01-09',
    projects: 5
  }
];

const DataTableDemo: React.FC = () => {
  const [data, setData] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // Simulate API call
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      setData(generateMockData());
      setLoading(false);
    };

    loadData();
  }, []);

  const getStatusBadge = (status: User['status']) => {
    const colors = {
      Active: { bg: '#dcfce7', color: '#166534', text: '🟢 Active' },
      Inactive: { bg: '#fef2f2', color: '#991b1b', text: '🔴 Inactive' },
      Pending: { bg: '#fef3c7', color: '#92400e', text: '🟡 Pending' }
    };
    
    const style = colors[status];
    
    return (
      <span style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '0.25rem 0.75rem',
        borderRadius: '9999px',
        fontSize: '0.75rem',
        fontWeight: '500',
        backgroundColor: style.bg,
        color: style.color
      }}>
        {style.text}
      </span>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const columns: Column<User>[] = [
    {
      key: 'name',
      title: 'Name',
      dataIndex: 'name',
      sortable: true,
      render: (value, record) => (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontWeight: '600', color: '#2d3748' }}>{value}</span>
          <span style={{ fontSize: '0.75rem', color: '#718096' }}>{record.email}</span>
        </div>
      )
    },
    {
      key: 'role',
      title: 'Role',
      dataIndex: 'role',
      sortable: true,
      render: (value) => (
        <span style={{ 
          color: '#4f46e5', 
          fontWeight: '500',
          fontSize: '0.875rem'
        }}>
          {value}
        </span>
      )
    },
    {
      key: 'status',
      title: 'Status',
      dataIndex: 'status',
      sortable: true,
      render: getStatusBadge,
      align: 'center'
    },
    {
      key: 'projects',
      title: 'Projects',
      dataIndex: 'projects',
      sortable: true,
      align: 'center',
      render: (value) => (
        <span style={{ 
          fontWeight: '600',
          color: value > 10 ? '#059669' : value > 5 ? '#d97706' : '#6b7280'
        }}>
          {value}
        </span>
      )
    },
    {
      key: 'joinDate',
      title: 'Join Date',
      dataIndex: 'joinDate',
      sortable: true,
      render: formatDate
    },
    {
      key: 'lastActive',
      title: 'Last Active',
      dataIndex: 'lastActive',
      sortable: true,
      render: (value) => {
        const date = new Date(value);
        const now = new Date();
        const diffTime = Math.abs(now.getTime() - date.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        let color = '#059669'; // green
        if (diffDays > 7) color = '#d97706'; // orange  
        if (diffDays > 30) color = '#dc2626'; // red
        
        return (
          <span style={{ color, fontWeight: '500' }}>
            {diffDays === 1 ? 'Today' : `${diffDays} days ago`}
          </span>
        );
      }
    }
  ];

  const handleRowClick = (user: User) => {
    setSelectedUser(user);
    console.log('Selected user:', user);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* User Selection Feedback */}
      {selectedUser && (
        <div style={{
          padding: '1rem',
          background: '#eff6ff',
          border: '1px solid #bfdbfe',
          borderRadius: '8px',
          color: '#1e40af'
        }}>
          <strong>Selected User:</strong> {selectedUser.name} ({selectedUser.role})
          <button 
            onClick={() => setSelectedUser(null)}
            style={{
              marginLeft: '1rem',
              padding: '0.25rem 0.5rem',
              fontSize: '0.75rem',
              background: 'transparent',
              border: '1px solid currentColor',
              borderRadius: '4px',
              cursor: 'pointer',
              color: 'inherit'
            }}
          >
            Clear
          </button>
        </div>
      )}

      {/* Main Data Table */}
      <DataTable
        columns={columns}
        data={data}
        loading={loading}
        searchable={true}
        searchPlaceholder="Search by name, email, or role..."
        pagination={{
          pageSize: 8,
          showSizeChanger: true,
          showTotal: true
        }}
        onRowClick={handleRowClick}
        maxHeight="600px"
        empty={{
          title: 'No Team Members Found',
          description: 'Try adjusting your search criteria or add new team members.',
          icon: '👥'
        }}
      />

      {/* Feature Overview */}
      <div style={{
        marginTop: '1rem',
        padding: '1rem',
        background: '#f7fafc',
        borderRadius: '8px',
        fontSize: '0.875rem',
        color: '#4a5568'
      }}>
        <h4 style={{ margin: '0 0 0.5rem 0', color: '#2d3748' }}>🚀 Features Demonstrated:</h4>
        <ul style={{ margin: 0, paddingLeft: '1.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '0.25rem' }}>
          <li>Real-time search and filtering</li>
          <li>Column sorting (click headers)</li>
          <li>Custom cell rendering</li>
          <li>Status badges and styling</li>
          <li>Row click handling</li>
          <li>Pagination with size options</li>
          <li>Loading states</li>
          <li>Empty state handling</li>
          <li>Responsive design</li>
          <li>Accessibility support</li>
        </ul>
      </div>
    </div>
  );
};

export default DataTableDemo;