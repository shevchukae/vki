import { useQuery } from '@tanstack/react-query';
import { getGroupsApi } from '@/api/groupsApi';
import type StudentInterface from '@/types/StudentInterface';

interface StudentHookInterface {
  students: StudentInterface[];
}

const useStudents = (): StudentHookInterface => {
  // const queryClient = useQueryClient();

  const { data } = useQuery({
    queryKey: ['students'],
    queryFn: () => getStudentsApi(),
    enabled: false,
  });

  return {
    students: data ?? [],
  };
};

export default useStudents;
function getStudentsApi(): any {
    throw new Error('Function not implemented.');
}

