import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { createTopicInputSchema, type CreateTopicInput } from '../../schemas/topicSchema';
import { useTopics } from '../../hooks/useTopics';
import styles from './TopicForm.module.css';

export function TopicForm() {
  const { addTopic } = useTopics();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateTopicInput>({
    resolver: zodResolver(createTopicInputSchema),
    defaultValues: {
      title: '',
      description: '',
    },
  });

  const onSubmit = (values: CreateTopicInput) => {
    addTopic(values);
    reset();
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="topic-title">
          Title
        </label>
        <input
          id="topic-title"
          className={styles.input}
          type="text"
          placeholder="What should we discuss?"
          aria-invalid={errors.title ? 'true' : undefined}
          {...register('title')}
        />
        {errors.title && <span className={styles.error}>{errors.title.message}</span>}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="topic-description">
          Description
        </label>
        <textarea
          id="topic-description"
          className={styles.textarea}
          placeholder="Add context or details (optional)"
          aria-invalid={errors.description ? 'true' : undefined}
          {...register('description')}
        />
        {errors.description && <span className={styles.error}>{errors.description.message}</span>}
      </div>

      <button type="submit" className={styles.submit}>
        Add topic
      </button>
    </form>
  );
}
