### Folder Structure

```
/
├── app/                    # Next.js App Router (file-based routing)
│   ├── auth/
│   │   ├── page.tsx              # Login page
│   │   ├── utils.ts              # Auth-specific logic/helpers
│   │   └── components/
│   │       └── LoginButton.tsx   # Auth UI components
│   ├── dashboard/
│   │   ├── layout.tsx            # Dashboard layout
│   │   ├── transactions/
│   │   │   ├── page.tsx          # Transactions list
│   │   │   ├── new/page.tsx      # Add transaction
│   │   │   ├── [id]/edit/page.tsx # Edit transaction
│   │   │   ├── utils.ts          # Transaction-specific utils
│   │   │   └── components/
│   │   │       ├── TransactionForm.tsx
│   │   │       └── TransactionList.tsx
│   │   └── categories/
│   │       ├── page.tsx
│   │       ├── utils.ts          # Category-specific utils
│   │       └── components/
│   │           ├── CategoryForm.tsx
│   │           └── CategoryList.tsx
├── components/            # Shared components used across the app
│   ├── Sidebar.tsx
│   └── Header.tsx
├── lib/                   # Global utilities and configurations
│   ├── convex.ts          # Convex client initialization
│   └── utils.ts           # Global helpers (formatDate, formatCurrency, etc.)
├── styles/
│   └── globals.css        # Global styles
├── types/                 # TypeScript type definitions
├── services/              # API services (domain-based organization)
├── queries/               # React Query hooks (domain-based organization)
├── atoms/                 # Jotai atoms for complex state
└── docs/                  # Documentation
```

## 📁 Domain-based Organization

### Services Layer (`/services/[domain]/`)

```typescript
// services/[domain]/[domain]Services.ts
import { instance } from '@/services/instance'
import { DomainType } from '@/types/[domain]'

export const domainServices = {
  getData: async (params?: ParamsType): Promise<DomainType[]> => {
    const result = await instance.get('/api/[domain]/endpoint', { params })
    return result.data
  },

  createData: async (data: CreateType): Promise<DomainType> => {
    const result = await instance.post('/api/[domain]/endpoint', data)
    return result.data
  }

  // ... other CRUD operations
}
```

### Queries Layer (`/queries/[domain]/`)

```typescript
// queries/[domain]/use[Domain].ts
import { domainServices } from '@/services/[domain]'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'

const QUERY_KEY = '[DOMAIN]'

export const useGetDomainData = (params: ParamsType, enabled = true) => {
  return useQuery({
    queryKey: [QUERY_KEY, params],
    queryFn: async () => {
      const response = await domainServices.getData(params)
      return response.data || []
    },
    enabled,
    staleTime: 2 * 60 * 1000, // 2 minutes
    gcTime: 5 * 60 * 1000 // 5 minutes
  })
}

export const useCreateDomainData = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateType) => domainServices.createData(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] })
    }
  })
}
```

### Clean Imports

```typescript
// services/[domain]/index.ts
export * from './[domain]Services'

// queries/[domain]/index.ts
export * from './use[Domain]'

// Usage
import { domainServices } from '@/services/[domain]'
import { useGetDomainData } from '@/queries/[domain]'
```

## 🔧 API Integration Pattern

### Convex Client Usage

Tất cả services đều sử dụng Convex client từ `@/lib/convex`:

```typescript
import { convex } from '@/lib/convex'

// ✅ Đúng - Sử dụng Convex client
const result = await convex.query(api.domain.getData, { params })

// ✅ Mutation với Convex
await convex.mutation(api.domain.createData, { data })

// ❌ Không tạo client mới
const myClient = new ConvexReactClient({...})
```

### Convex Features

- **Real-time subscriptions**: Automatic data synchronization
- **Optimistic updates**: UI updates immediately
- **Offline support**: Works offline with local state
- **Type safety**: Full TypeScript support với generated types
- **Authentication**: Built-in auth integration

### Convex Query/Mutation Pattern

```typescript
// Query - Read operations
const data = await convex.query(api.domain.getData, { filter: params })

// Mutation - Write operations
const result = await convex.mutation(api.domain.createData, { data })

// Convex automatically handles:
- Real-time updates
- Optimistic updates
- Error handling
- Type safety
```

## 🎯 State Management Strategy

### React Query (Primary)

- **Caching**: staleTime, gcTime configuration
- **Background Refetch**: Automatic data freshness
- **Error Handling**: Built-in retry logic
- **Loading States**: isLoading, isError, isSuccess

### Jotai Atoms (Complex State)

- **Local State**: Component-level state với atoms
- **Cross-component Communication**: Share state between components
- **Optimistic Updates**: Update UI immediately
- **Persistence**: Keep state across navigation

### When to use what:

```typescript
// ✅ React Query: API data, server state
const { data, isLoading } = useQuery({...})

// ✅ Jotai: Complex UI state, optimistic updates
const [uiState, setUiState] = useAtom(uiAtom)

// ✅ Both: API data + local state management
const { data } = useQuery(...)
const [localData, setLocalData] = useAtom(dataAtom)
```

## 📝 Coding Guidelines

### TypeScript

```typescript
// ✅ Interface cho API responses
interface ApiResponse<T> {
  data: T
  message?: string
  pagination?: PaginationType
}

// ✅ Generic types cho reusability
interface BaseEntity {
  id: string
  createdAt: string
  updatedAt: string
}

// ✅ Union types cho status
type LoadingState = 'idle' | 'loading' | 'success' | 'error'
```

### Naming Convention

```typescript
// Services
export const domainServices = { ... }           // camelCase
export const getUserProfile = async () => ...   // camelCase

// Queries
export const useGetUserProfile = () => ...      // PascalCase with use prefix
export const useCreateUser = () => ...          // PascalCase with use prefix

// Atoms
export const userAtom = atom<User>()            // camelCase with Atom suffix
export const userActionsAtom = atom(...)        // camelCase with ActionsAtom suffix

// Components
const UserProfile = () => ...                   // PascalCase
const UserListItem = () => ...                  // PascalCase

// Files
// convex/domain.ts
// queries/domain/useDomain.ts
// atoms/domain.ts
// types/domain.ts
// app/dashboard/domain/utils.ts (route-specific utilities)
// app/dashboard/domain/components/Component.tsx (route-specific components)
```

### Global vs Route-specific Utilities

```typescript
// ✅ Global utilities in /lib/utils.ts
export const formatCurrency = (amount: number) => `$${amount.toFixed(2)}`
export const formatDate = (date: Date) => date.toLocaleDateString()
export const cn = (...classes: string[]) => classes.filter(Boolean).join(' ')

// ✅ Route-specific utilities in /app/[route]/utils.ts
export const formatTransactionAmount = (amount: number) => {
  const sign = amount >= 0 ? '+' : '-'
  return `${sign}${formatCurrency(Math.abs(amount))}`
}

export const validateTransactionForm = (data: TransactionFormData) => {
  // Route-specific validation logic
  return { isValid: true, errors: {} }
}
```

### Error Handling

```typescript
// ✅ Centralized error handling
export const useCreateData = () => {
  return useMutation({
    mutationFn: createData,
    onError: (error) => {
      console.error('Create failed:', error)
      // Handle error (toast, analytics, etc.)
    }
  })
}

// ✅ Loading states
const { isLoading, isError, error } = useQuery(...)
if (isLoading) return <Skeleton />
if (isError) return <ErrorMessage error={error} />
```

## 📁 Route-specific Organization Pattern

### Feature-based Structure

Mỗi route có tổ chức riêng với `utils.ts` và `components/`:

```typescript
// app/dashboard/transactions/utils.ts
export const formatTransactionAmount = (amount: number) => {
  // Transaction-specific formatting logic
}

export const validateTransactionForm = (data: TransactionFormData) => {
  // Transaction-specific validation
}

// app/dashboard/transactions/components/TransactionForm.tsx
import { validateTransactionForm } from '../utils'

const TransactionForm = () => {
  // Component logic here
}
```

### Shared vs Route-specific Code

```typescript
// ✅ Global utilities in /lib/utils.ts
export const formatCurrency = (amount: number) => `$${amount.toFixed(2)}`
export const formatDate = (date: Date) => date.toLocaleDateString()

// ✅ Route-specific utilities in /app/[route]/utils.ts
export const formatTransactionAmount = (amount: number) => {
  // Custom logic for transaction amounts
  return formatCurrency(Math.abs(amount))
}
```

## 🔄 Data Flow Pattern

### Standard Convex Flow

```typescript
// 1. Convex functions (in /convex/ directory)
export const getTransactions = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    return await ctx.db.query("transactions")
      .filter(q => q.eq(q.field("userId"), args.userId))
      .collect()
  }
})

export const createTransaction = mutation({
  args: { data: v.object({...}) },
  handler: async (ctx, args) => {
    return await ctx.db.insert("transactions", args.data)
  }
})

// 2. React hooks trong route utils
// app/dashboard/transactions/utils.ts
export const useTransactions = (userId: string) => {
  return useQuery({
    queryKey: ['transactions', userId],
    queryFn: () => convex.query(api.transactions.getTransactions, { userId })
  })
}

// 3. Component layer
const TransactionList = () => {
  const { data: transactions, isLoading } = useTransactions(userId)

  if (isLoading) return <Skeleton />

  return <TransactionListView transactions={transactions} />
}
```

### Optimistic Updates với Atoms

```typescript
export const useCreateUserOptimistic = () => {
  const [, setUsers] = useAtom(usersAtom)

  return useMutation({
    mutationFn: userServices.createUser,
    onMutate: async (newUser) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries(['users'])

      // Snapshot previous value
      const previousUsers = queryClient.getQueryData(['users'])

      // Optimistically update
      setUsers((prev) => [newUser, ...prev])

      return { previousUsers }
    },
    onError: (err, newUser, context) => {
      // Rollback on error
      if (context?.previousUsers) {
        setUsers(context.previousUsers)
      }
    },
    onSettled: () => {
      // Always refetch
      queryClient.invalidateQueries(['users'])
    }
  })
}
```

## 🎨 Component Patterns

### Custom Hooks for Business Logic

```typescript
// ✅ Extract business logic to hooks
export const useUserActions = () => {
  const createUser = useCreateUser()
  const updateUser = useUpdateUser()
  const deleteUser = useDeleteUser()

  const handleCreate = useCallback((data) => {
    createUser.mutate(data, {
      onSuccess: () => toast.success('User created!')
    })
  }, [createUser])

  return { handleCreate, handleUpdate, handleDelete }
}

// Component chỉ focus vào UI
const UserForm = () => {
  const { handleCreate } = useUserActions()

  return (
    <View>
      {/* Form UI */}
      <Button onPress={() => handleCreate(formData)} />
    </View>
  )
}
```

### Loading & Error States

```typescript
const DataComponent = () => {
  const { data, isLoading, error, refetch } = useData()

  if (isLoading) return <SkeletonLoader />
  if (isError) return <ErrorView error={error} onRetry={refetch} />

  return <DataView data={data} />
}
```

## 📋 Checklist khi tạo feature mới

### 1. Planning Phase

- [ ] Xác định domain name (users, products, orders, etc.)
- [ ] List ra các API endpoints cần thiết
- [ ] Design data models và types
- [ ] Xác định caching strategy

### 2. Implementation Phase

- [ ] Tạo types trong `/types/[domain].ts`
- [ ] Tạo Convex functions trong `/convex/[domain].ts`
- [ ] Tạo route structure trong `/app/dashboard/[domain]/`
  - [ ] `page.tsx` - Main page
  - [ ] `utils.ts` - Route-specific logic
  - [ ] `components/` - Route-specific components
- [ ] Tạo queries trong `/queries/[domain]/use[Domain].ts` (nếu cần)
- [ ] Tạo atoms nếu cần complex state trong `/atoms/[domain].ts`
- [ ] Update shared components trong `/components/` nếu cần

### 3. Testing Phase

- [ ] Test API integration
- [ ] Test loading/error states
- [ ] Test optimistic updates
- [ ] Test pagination nếu có

### 4. Documentation Phase

- [ ] Update types exports trong `/types/index.ts`
- [ ] Add README cho domain mới nếu phức tạp

## 🚀 Performance Best Practices

### React Query Optimization

```typescript
// ✅ Sử dụng enabled để control khi nào query chạy
const { data } = useQuery({
  queryKey: ['user', userId],
  queryFn: () => getUser(userId),
  enabled: !!userId // Chỉ chạy khi có userId
})

// ✅ Sử dụng staleTime phù hợp
const { data } = useQuery({
  queryKey: ['static-data'],
  queryFn: getStaticData,
  staleTime: 5 * 60 * 1000 // 5 minutes cho data ít thay đổi
})
```

### Atom Optimization

```typescript
// ✅ Sử dụng derived atoms cho computed values
export const filteredUsersAtom = atom((get) => {
  const users = get(usersAtom)
  const filter = get(userFilterAtom)
  return users.filter((user) => user.name.includes(filter))
})

// ✅ Sử dụng useCallback cho expensive operations
const expensiveOperation = useCallback(() => {
  // Heavy computation
}, [dependencies])
```
